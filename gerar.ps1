# Gera o user.css do tema Frutiger Aero: junta o user.base.css com o wallpaper
# da pasta assets embutido em base64 (o Spicetify não copia a pasta assets
# para dentro do Spotify, então um url("assets/...") não funcionaria).
# O PNG é convertido para JPEG (qualidade 90) só na hora de embutir, para o
# user.css não ficar com vários MB. O arquivo original não é alterado.
#
# Para trocar o wallpaper: substitua assets\frutiger1.png e rode:
#   powershell -File gerar.ps1 ; spicetify apply
Add-Type -AssemblyName System.Drawing
$t = $PSScriptRoot
$origem = "$t\assets\frutiger1.png"

$img = [Drawing.Image]::FromFile($origem)
try {
  $codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $params = New-Object Drawing.Imaging.EncoderParameters 1
  $params.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), 90L
  $ms = New-Object IO.MemoryStream
  $img.Save($ms, $codec, $params)
  $b64 = [Convert]::ToBase64String($ms.ToArray())
} finally {
  $img.Dispose()
}

$out = [IO.File]::ReadAllText("$t\user.base.css", [Text.Encoding]::UTF8)
$out += "`n/* ===== Wallpaper embutido (gerado pelo gerar.ps1, não editar) ===== */`n"
$out += ":root {`n  --fa-wallpaper: url(`"data:image/jpeg;base64,$b64`");`n}`n"
[IO.File]::WriteAllText("$t\user.css", $out, (New-Object Text.UTF8Encoding $false))
"user.css gerado ($([math]::Round((Get-Item "$t\user.css").Length/1KB)) KB)"
