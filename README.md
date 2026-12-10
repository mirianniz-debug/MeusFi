# Meus Fí

Painel de vacinas (V10 e raiva), vermífugo e antipulga dos cães da Secretaria de Obras de Jaguariúna/SP e dos cães de casa.

**Site:** https://mirianniz-debug.github.io/MeusFi/

## O que dá para fazer

- Ver o que está atrasado ou perto do prazo e registrar uma dose com "Dei hoje".
- Registrar a mesma dose para vários cães de uma vez.
- Editar nome, peso, foto e observações de cada cão, e adicionar ou remover cães.
- Gerar uma arte em PNG com a tabela dos cães escolhidos, para compartilhar.
- Baixar um arquivo de lembretes (.ics) para o Google Agenda ou o celular.

## Onde ficam os dados

Os dados ficam guardados no navegador de cada aparelho. Use "Seus dados e cópia de segurança" para baixar uma cópia e restaurá-la em outro aparelho.

## Estrutura

- `index.html`: a página pronta (gerada, não edite à mão).
- `src/template.html`: o código-fonte da página.
- `src/build.py`: gera o `index.html` (`python src/build.py`).
- `dados/`: dados iniciais dos cães e dos intervalos.
- `assets/`: desenhos dos cães e enfeites.
- `fotos/`: fotos dos cães usadas no site.
