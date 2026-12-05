# Frutiger Aero: tema para Spicetify

Tema claro para o [Spicetify](https://spicetify.app) inspirado na estética **Frutiger Aero** (2005–2010): vidro branco no estilo Windows Vista / 7 Aero, brilhos glossy, bolhas, água e uma cidade ecofuturista no fundo. Destaques em ciano, aqua, turquesa e verde-esmeralda.

![Home com vidro branco, bolhas e lens flare nas capas](screenshots/home.jpg)

![Tela de letra com o wallpaper aparecendo inteiro](screenshots/letra.jpg)

## O que o tema faz

**Visual**
- Wallpaper ecofuturista na janela inteira, aparecendo entre os painéis e quase sem cobertura na área central
- Painéis de **vidro branco** com reflexo glossy, bordas luminosas e sombras suaves
- Texto azul-marinho com halo branco (como os títulos do Vista), legível sobre o céu e a grama
- Menus, dicas e seleções no estilo **Windows 7** (destaque azul-claro brilhante)
- Botões de play como **esferas de vidro** aqua; botões primários como pílulas glossy
- Barra de progresso como um **tubo de vidro com água** correndo enquanto a música toca
- **Lens flare em várias camadas** nas capas: estrela de raios, raio anamórfico, halo arco-íris e "fantasmas" coloridos. A luz varre a capa ao passar o mouse.
- Letras brancas sobre o wallpaper, com brilho aqua na linha atual
- Botões da janela (minimizar / maximizar / fechar) em vidro azul no estilo Vista

**Animações** (`theme.js`)
- **Bolhas flutuando** pela janela, que **estouram em gotinhas** quando o mouse passa por cima
- Bolhas iridescentes subindo atrás do vidro
- Raios de sol, reflexos de lente, faixas "aurora" e brilhinhos piscando
- Um peixinho dourado e uma borboleta aqua passeando de vez em quando
- **Ondas de água** a cada clique
- Orbe de play soltando ondas enquanto a música toca

Tudo é animado só com `transform` e `opacity`, e pausa quando o Spotify está minimizado.

## Instalação

Precisa do [Spicetify](https://spicetify.app/docs/getting-started) instalado.

### Pelo Marketplace (mais fácil)

Abra o **Marketplace** no Spotify, vá na aba **Temas**, procure por **Frutiger Aero** e clique em **Instalar**.

### Manualmente, pelo terminal

**Windows (PowerShell):**

```powershell
git clone https://github.com/aoi1231/spicetify-theme-frutigeraero "$env:APPDATA\spicetify\Themes\FrutigerAero"
spicetify config current_theme FrutigerAero color_scheme Branco inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

**Linux / macOS:**

```bash
git clone https://github.com/aoi1231/spicetify-theme-frutigeraero ~/.config/spicetify/Themes/FrutigerAero
spicetify config current_theme FrutigerAero color_scheme Branco inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

## Estrutura

| Arquivo | Para que serve |
|---|---|
| `color.ini` | Paleta de cores (esquema `Branco`) |
| `user.base.css` | O visual do tema. **Edite este.** |
| `user.css` | Gerado a partir do `user.base.css`, com o wallpaper embutido. Não edite à mão. |
| `theme.js` | Bolhas, lens flare animado, peixe, borboleta, ondas de clique |
| `assets/frutiger1.png` | O wallpaper |
| `gerar.ps1` | Gera o `user.css` |

O wallpaper fica embutido no `user.css` (em JPEG, base64) porque o Spicetify não copia a pasta `assets` para dentro do Spotify.

## Personalizar

No início do `user.base.css`:
- `--fa-vidro-centro`: quanto o vidro da área central cobre o wallpaper (0 = totalmente limpo)

Na seção "LETRAS" do `user.base.css`:
- `--lyrics-color-background`: intensidade do véu azul atrás da letra

No início do `theme.js`:
- `BOLHAS_FRENTE` / `BOLHAS_FUNDO`: quantidade de bolhas
- `ONDAS_NO_CLIQUE`: liga ou desliga as ondas de água no clique
- `RESPEITAR_MENOS_MOVIMENTO`: `true` desliga as animações quando o Windows estiver com "Mostrar animações" desligado

Depois de editar o CSS ou trocar o wallpaper:

```powershell
powershell -ExecutionPolicy Bypass -File gerar.ps1
spicetify apply
```

## Depois de uma atualização do Spotify

Quando o Spotify se atualiza, o tema some. Normalmente basta rodar:

```
spicetify backup apply
```

Se der erro de versão diferente do backup, reinstale o Spotify e rode o mesmo comando.

Algumas regras usam classes internas do Spotify (feito para a versão 1.3.12). Se uma atualização mudar essas classes, o efeito correspondente pode sumir, mas o tema continua funcionando.
