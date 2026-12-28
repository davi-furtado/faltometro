# Faltômetro

Calculadora web que mostra quantas aulas ainda dá para faltar, a partir das faltas, das aulas
dadas e/ou das aulas totais.

[Acesse a calculadora](https://davi-furtado.github.io/faltometro/)

![Faltômetro com 8 faltas em 40 aulas dadas e 80 aulas totais, e o resultado: dentro do limite](docs/faltometro.png)

Não é preciso escolher um "modo": o resultado se adapta às informações preenchidas.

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

## Tecnologias

* HTML5, CSS3 e JavaScript, sem etapa de build
* [Bootstrap](https://getbootstrap.com/): grid, estilos de base e modal
* [Roboto](https://fontsource.org/fonts/roboto), distribuída pelo Fontsource
* [Biome](https://biomejs.dev/): formatação e lint

O visual Material Design 3 é feito com CSS próprio, em `css/style.css`. O Bootstrap e a fonte são
servidos pelo próprio site, sem CDN.

## Como executar

É necessário ter o [Node.js](https://nodejs.org/) instalado. O deploy usa a versão 22.

```bash
git clone https://github.com/davi-furtado/faltometro.git
cd faltometro
npm ci
npm run prepare-assets
```

Depois, abra `index.html` no navegador ou use o Live Server do VS Code.

A pasta `src/` não vai para o repositório. Sem os dois comandos `npm`, a página abre sem o
Bootstrap e sem a fonte, e o modal não funciona.

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run prepare-assets` | Copia o Bootstrap e a Roboto de `node_modules` para `src/` |
| `npm run format` | Formata o código |
| `npm run lint` | Procura problemas no código |
| `npm run check` | Verifica formatação e lint juntos |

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

## Estrutura

```text
faltometro/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml    # Publicação no GitHub Pages
├── css/
│   └── style.css               # Tema e componentes
├── docs/
│   └── faltometro.png          # Imagem deste README
├── js/
│   └── script.js               # Cálculos, validação e apresentação
├── scripts/
│   └── copy-assets.js          # Copia as dependências para src/
├── src/                        # Gerado por prepare-assets, fora do Git
│   ├── css/
│   │   └── bootstrap.min.css
│   ├── fonts/
│   │   └── roboto-latin-wght-normal.woff2
│   └── js/
│       └── bootstrap.bundle.min.js
├── .editorconfig
├── .gitignore
├── biome.json
├── index.html                  # Página e modal das fórmulas
├── LICENSE
├── package-lock.json
├── package.json
└── README.md
```

## Publicação

A cada push na branch `main`, o GitHub Actions executa `npm ci` e `npm run prepare-assets` e
publica o site no GitHub Pages. O workflow também pode ser iniciado manualmente.

## Objetivo

Projeto desenvolvido para praticar:

* HTML semântico;
* CSS responsivo;
* JavaScript;
* manipulação do DOM;
* eventos de formulário;
* validação de dados;
* funções;
* separação entre lógica e interface;
* resolução de problemas matemáticos com programação.

## Licença

Este projeto está disponível sob a licença MIT.
Acesse o arquivo [LICENSE](LICENSE) para mais informações.
