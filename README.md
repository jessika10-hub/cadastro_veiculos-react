# Cadastro de veículos | Sistema de Lavação

Aplicação React com Vite para a atividade Mão na Massa 2. O formulário valida placa, marca, modelo, ano e cor enquanto a pessoa digita. Ao salvar, exibe uma simulação de `POST /api/veiculos` com corpo JSON. A simulação não envia dados pela rede.

## Executar no computador

Com Node.js 22.12 ou superior, abra o terminal na pasta do projeto:

```bash
npm install
npm run dev
```

Abra o endereço indicado pelo Vite. Para gerar a versão de produção, execute `npm run build`. A saída fica em `dist`.

## Como funciona

- `useState` guarda os dados do veículo, os erros, a disponibilidade do botão Salvar e a requisição gerada.
- `onChange={handleChange}` atualiza o campo editado e chama `validarCampo`. A placa aceita o padrão antigo e o Mercosul.
- `useEffect` acompanha os dados e os erros. Quando todos os campos estão preenchidos e válidos, chama `setPodeSalvar(true)`.
- `handleSubmit` impede o recarregamento da página, verifica os dados e usa `JSON.stringify` para montar o corpo. O ano vai como número e a placa sai em maiúsculas e sem hífen.

## Publicação

1. Crie um repositório no GitHub e envie o conteúdo desta pasta, com o `package.json` na raiz.
2. Na Vercel, selecione **Add New → Project** e importe o repositório.
3. Selecione **Vite** como framework. Use `npm run build` e saída `dist` se precisar preencher esses campos.
4. Selecione **Deploy**. Abra e teste a URL de produção antes de entregar o link.
