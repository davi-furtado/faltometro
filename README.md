<div align="center">

# Faltômetro

_Descubra quantas aulas ainda dá para faltar._

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=for-the-badge)](LICENSE)

🇧🇷 Português | [🇺🇸 English](en.md)

[Acessar a calculadora](https://davi-furtado.github.io/faltometro/)

</div>

## Sobre

Calculadora web que mostra quantas aulas ainda dá para faltar, a partir das faltas, das aulas
dadas e/ou das aulas totais.

![Faltômetro com 8 faltas em 40 aulas dadas e 80 aulas totais, e o resultado: dentro do limite](docs/faltometro.png)

Não é preciso escolher um "modo": o resultado se adapta às informações preenchidas.

O projeto foi feito para praticar:

* HTML semântico;
* CSS responsivo;
* JavaScript;
* manipulação do DOM;
* eventos de formulário;
* validação de dados;
* funções;
* separação entre lógica e interface;
* resolução de problemas matemáticos com programação.

## Funcionalidades

* Faltas possíveis nas próximas aulas, com base nas aulas já dadas.
* Faltas que ainda cabem até o fim da disciplina, com base nas aulas totais.
* Aulas seguidas que é preciso assistir para voltar ao limite.
* Porcentagem atual de faltas, máximo de faltas e aulas restantes.
* Limite de faltas personalizável, com até duas casas decimais.
* Situação geral em destaque, com os demais números em "Ver detalhes do cálculo".
* Botão de informação, no canto da página, que abre um modal com todas as fórmulas e exemplos.
* Validação com a mensagem de erro no próprio campo.
* Interface responsiva, em modo escuro, no estilo Material Design 3.

## Instalação

### Requisitos

- [Node.js](https://nodejs.org/) (o deploy usa a versão 22)

### Passo a passo

```bash
git clone https://github.com/davi-furtado/faltometro.git
cd faltometro
npm ci
npm run dev
```

Abra `http://localhost`, ou `http://IP-DO-PC` no celular ligado à mesma rede. Se a porta 80
estiver ocupada ou bloqueada, rode `npx serve --listen 4321 .`. Use o servidor em vez de abrir o arquivo: links sem `.html` não
funcionam com o arquivo aberto direto no navegador.

A pasta `src/` não vai para o repositório: o `npm run dev` a cria. Sem ela, a página abre sem o
Bootstrap e sem a fonte, e o modal não funciona.

### Com Docker

Em vez dos passos acima, com o [Docker](https://docs.docker.com/get-started/get-docker/) instalado, rode na pasta do projeto:

```bash
docker build -t faltometro .
docker run --rm -p 80:8080 faltometro
```

Abra `http://localhost/`. Se a porta 80 estiver ocupada, troque `80:8080` por `8080:8080` e abra na porta 8080.

## Como usar

| Campo | Preenchimento | Descrição |
| --- | --- | --- |
| Aulas faltadas | Obrigatório | Quantidade de aulas que o aluno já faltou |
| Aulas dadas | Opcional* | Quantidade de aulas que já foram ministradas |
| Aulas totais | Opcional* | Quantidade de aulas previstas para a disciplina |
| Porcentagem máxima de faltas | Obrigatório | Limite permitido; o valor inicial é `25%` |

\* É preciso informar pelo menos um dos dois: **aulas dadas** ou **aulas totais**.

### Apenas aulas dadas

Atende às disciplinas em que o professor não informa o total de aulas previstas.

```text
Faltas: 8
Aulas dadas: 40
Limite: 25%
```

Resultado:

```text
Você está dentro do limite
Nas próximas aulas, você pode faltar: 2 aulas
20% de faltas até agora (limite: 25%)
```

Se o limite já foi ultrapassado, o resultado mostra quantas aulas seguidas é preciso assistir
para voltar a ele. Com 15 faltas em 40 aulas, são 20.

### Apenas aulas totais

```text
Faltas: 8
Aulas totais: 80
Limite: 25%
```

Resultado:

```text
Você está dentro do limite
Você ainda pode faltar: 12 aulas
Faltas usadas: 8 de 20
```

### Aulas dadas e aulas totais

```text
Faltas: 8
Aulas dadas: 40
Aulas totais: 80
Limite: 25%
```

O resultado destaca as duas respostas:

```text
Você está dentro do limite

Até o fim da disciplina
Você ainda pode faltar: 12 aulas

Pelas aulas já dadas
Nas próximas aulas, você pode faltar: 2 aulas
```

Os números são diferentes porque respondem a perguntas diferentes. O primeiro considera a
disciplina inteira. O segundo indica quantas das próximas aulas podem ser perdidas sem que a
porcentagem atual passe do limite, e aumenta conforme o aluno assiste a mais aulas.

Quando todas as aulas já foram dadas, só o resultado da disciplina é exibido.

## Situações

Quando as aulas totais são informadas, elas definem a situação geral:

| Situação | Quando aparece |
| --- | --- |
| Você está dentro do limite | Ainda cabem faltas na disciplina |
| Acima do limite por enquanto, mas dá para recuperar | A porcentagem atual passou do limite, mas ainda cabem faltas na disciplina |
| Você não pode mais faltar | O máximo de faltas da disciplina foi atingido |
| Você passou do limite | O máximo de faltas da disciplina foi ultrapassado |
| Você terminou dentro do limite | Todas as aulas foram dadas e o máximo não foi ultrapassado |

Quando apenas as aulas dadas são informadas:

| Situação | Quando aparece |
| --- | --- |
| Você está dentro do limite | Ainda é possível faltar a pelo menos uma das próximas aulas |
| Você está dentro do limite, mas sem margem | Faltar à próxima aula ultrapassa o limite |
| Você está acima do limite | A porcentagem atual passou do limite |

Atingir exatamente o limite ainda conta como estar dentro dele.

## Cálculos

Nas fórmulas, $L$ é o limite em decimal (25% = 0,25). As mesmas contas estão no modal de
informações do site; ao mudar uma fórmula, atualize os dois lugares.

### Porcentagem de faltas

$$
\frac{\text{faltas}}{\text{aulas dadas}} \cdot 100
$$

### Faltas possíveis nas próximas aulas

$$
\frac{L \cdot \text{aulas dadas} - \text{faltas}}{1 - L}
$$

Arredondado para baixo. A divisão por $1 - L$ existe porque cada nova falta também conta como
uma nova aula dada.

### Aulas seguidas para voltar ao limite

$$
\frac{\text{faltas}}{L} - \text{aulas dadas}
$$

Arredondado para cima. Só aparece quando a porcentagem atual está acima do limite.

### Máximo de faltas na disciplina

$$
\text{aulas totais} \cdot L
$$

Arredondado para baixo.

### Faltas que ainda cabem na disciplina

$$
\text{máximo de faltas} - \text{faltas}
$$

### Faltas acima do limite

$$
\text{faltas} - \text{máximo de faltas}
$$

Só aparece quando o máximo da disciplina foi ultrapassado.

### Aulas restantes

$$
\text{aulas totais} - \text{aulas dadas}
$$

Quando esse número é conhecido, nenhuma das faltas possíveis passa dele.

### Barras de progresso

Até o fim da disciplina:

$$
\frac{\text{faltas}}{\text{máximo de faltas}} \cdot 100
$$

Pelas aulas já dadas:

$$
\frac{\text{porcentagem de faltas}}{\text{limite em porcentagem}} \cdot 100
$$

As barras param em 100%, mesmo quando o limite foi ultrapassado.

### Precisão

Para evitar erros de arredondamento com decimais, o código compara e arredonda usando o limite
em centésimos de porcentagem (25% = 2500).

## Validações

O sistema impede:

* campos obrigatórios vazios;
* ausência simultânea de aulas dadas e aulas totais;
* faltas ou aulas que não sejam números inteiros;
* faltas negativas;
* aulas dadas ou totais iguais ou menores que zero;
* faltas maiores que as aulas dadas ou totais;
* aulas dadas maiores que as aulas totais;
* limite menor que 0%, maior que 100% ou com mais de duas casas decimais.

## Desenvolvimento

### Tecnologias

* HTML5, CSS3 e JavaScript, sem etapa de build
* [Bootstrap](https://getbootstrap.com/): grid, estilos de base e modal
* [Roboto](https://fontsource.org/fonts/roboto), distribuída pelo Fontsource
* [Biome](https://biomejs.dev/): formatação e lint

O visual Material Design 3 é feito com CSS próprio, em `css/style.css`. O Bootstrap e a fonte são
servidos pelo próprio site, sem CDN.

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Prepara `src/` e abre o site na porta 80, sem `.html` nos endereços |
| `npm run prepare-assets` | Copia o Bootstrap e a Roboto de `node_modules` para `src/` |
| `npm run format` | Formata o código |
| `npm run lint` | Procura problemas no código |
| `npm run check` | Verifica formatação e lint juntos |

### Estrutura

Gerada com o [PyleTree](https://github.com/davi-furtado/pyletree) (`pyletree -git -d -n`); os comentários foram acrescentados à mão:

```text
faltometro/
├── .github/
│   └── workflows/
│       ├── ci.yml            # confere o código a cada push e pull request
│       └── deploy-pages.yml  # publicação no GitHub Pages
├── css/
│   └── style.css             # tema e componentes
├── docs/
│   └── faltometro.png        # imagem deste README
├── js/
│   └── script.js             # cálculos, validação e apresentação
├── scripts/
│   └── copy-assets.js        # copia as dependências para src/ (fora do Git)
├── .dockerignore
├── .editorconfig
├── .gitattributes
├── .gitignore
├── biome.json
├── Dockerfile                # imagem Docker
├── en.md                     # este README em inglês
├── index.html                # página e modal das fórmulas
├── LICENSE
├── nginx.conf                # servidor da imagem Docker
├── package-lock.json
├── package.json
└── README.md
```

### Publicação

A cada push na branch `main`, o GitHub Actions executa `npm ci` e `npm run prepare-assets` e
publica o site no GitHub Pages. O workflow também pode ser iniciado manualmente.

## Histórico de versões

Ainda não há versões publicadas. Todas as mudanças estão no [histórico de commits](https://github.com/davi-furtado/faltometro/commits/main).

## Como contribuir

Encontrou um erro ou tem uma ideia? Abra uma [issue](https://github.com/davi-furtado/faltometro/issues). Para enviar uma mudança:

1. Faça um [fork](https://github.com/davi-furtado/faltometro/fork) do repositório.
2. Crie um branch: `git checkout -b minha-mudanca`.
3. Faça o commit: `git commit -m "Descreva a mudança"`.
4. Envie o branch: `git push origin minha-mudanca`.
5. Abra um pull request.

Antes de enviar, rode `npm run check`.

## Autores

- [Davi Reis Furtado](https://github.com/davi-furtado)

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
