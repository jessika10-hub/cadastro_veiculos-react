import React, { useEffect, useState } from 'react';

const anoMaximo = new Date().getFullYear() + 1;
const campos = [
  { nome: 'placa', rotulo: 'Placa', exemplo: 'ABC1D23', limite: 8 },
  { nome: 'marca', rotulo: 'Marca', exemplo: 'Fiat', limite: 50 },
  { nome: 'modelo', rotulo: 'Modelo', exemplo: 'Argo', limite: 80 },
  { nome: 'ano', rotulo: 'Ano', exemplo: '2024', limite: 4, inputMode: 'numeric' },
  { nome: 'cor', rotulo: 'Cor', exemplo: 'Prata', limite: 40 },
];
const valoresIniciais = { placa: '', marca: '', modelo: '', ano: '', cor: '' };
const placaNormalizada = (placa) => placa.trim().toUpperCase().replace('-', '');

function validarCampo(nome, valor) {
  const texto = valor.trim();
  if (!texto) return 'Campo obrigatório.';
  if (nome === 'placa' && !/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(placaNormalizada(texto))) {
    return 'Informe uma placa como ABC-1234 ou ABC1D23.';
  }
  if (nome === 'ano' && (!/^\d{4}$/.test(texto) || Number(texto) < 1886 || Number(texto) > anoMaximo)) {
    return `Informe um ano entre 1886 e ${anoMaximo}.`;
  }
  if (['marca', 'modelo', 'cor'].includes(nome) && !/[\p{L}\p{N}]/u.test(texto)) {
    return 'Informe um valor com letras ou números.';
  }
  return '';
}

export default function App() {
  const [veiculo, setVeiculo] = useState(valoresIniciais);
  const [erros, setErros] = useState({});
  const [podeSalvar, setPodeSalvar] = useState(false);
  const [requisicao, setRequisicao] = useState(null);

  useEffect(() => {
    setPodeSalvar(campos.every(({ nome }) => Boolean(veiculo[nome].trim()) && erros[nome] === ''));
  }, [veiculo, erros]);

  function handleChange(evento) {
    const { name, value } = evento.target;
    const valor = name === 'placa' ? value.toUpperCase() : value;

    setVeiculo((atual) => ({ ...atual, [name]: valor }));
    setErros((atuais) => ({ ...atuais, [name]: validarCampo(name, valor) }));
    setRequisicao(null);
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    if (!podeSalvar || campos.some(({ nome }) => validarCampo(nome, veiculo[nome]))) return;

    const dados = {
      placa: placaNormalizada(veiculo.placa),
      marca: veiculo.marca.trim(),
      modelo: veiculo.modelo.trim(),
      ano: Number(veiculo.ano),
      cor: veiculo.cor.trim(),
    };

    setRequisicao({
      metodo: 'POST',
      endpoint: '/api/veiculos',
      tipo: 'application/json',
      corpo: JSON.stringify(dados, null, 2),
    });
  }

  return (
    <>
      <header><div className="limite">Sistema de Lavação</div></header>
      <main className="limite">
        <h1>Cadastro de veículos</h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="campos">
            {campos.map(({ nome, rotulo, exemplo, limite, inputMode }) => (
              <div className="campo" key={nome}>
                <label htmlFor={nome}>{rotulo}</label>
                <input
                  id={nome}
                  name={nome}
                  value={veiculo[nome]}
                  onChange={handleChange}
                  placeholder={exemplo}
                  maxLength={limite}
                  inputMode={inputMode}
                  required
                  aria-invalid={Boolean(erros[nome])}
                  aria-describedby={erros[nome] ? `${nome}-erro` : undefined}
                />
                {erros[nome] && <small id={`${nome}-erro`} className="erro">{erros[nome]}</small>}
              </div>
            ))}
          </div>
          <div className="acoes">
            <span role="status">{podeSalvar ? 'Dados válidos' : '*Todos os campos são obrigatórios.'}</span>
            <button type="submit" disabled={!podeSalvar}>Salvar</button>
          </div>
        </form>

        <section className="resultado" aria-labelledby="titulo-post">
          <h2 id="titulo-post">Requisição simulada</h2>
          <div aria-live="polite">
            {requisicao ? (
              <pre><code>{`${requisicao.metodo} ${requisicao.endpoint}\nContent-Type: ${requisicao.tipo}\n\n${requisicao.corpo}`}</code></pre>
            ) : (
              <p> As informações aparecerão aqui ao clicar em Salvar.</p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
