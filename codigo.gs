const PASTA_ORIGEM_ID = 'ID_PASTA_DE_ORIGEM'; // ID da pasta de origem

const PASTA_DESTINO_ID = 'ID_PASTA_DESTINO'; // ID da pasta destino


function copiarPastaDoCliente() {
  const pastaOrigem = DriveApp.getFolderById(PASTA_ORIGEM_ID);
  const pastaDestinoPrincipal = DriveApp.getFolderById(PASTA_DESTINO_ID);

  const pastaCopiada = pastaDestinoPrincipal.createFolder(
    pastaOrigem.getName()
  );

  const resultado = {
    pastasCriadas: 1,
    arquivosCopiados: 0,
    erros: []
  };

  copiarConteudoRecursivamente_(
    pastaOrigem,
    pastaCopiada,
    resultado
  );

  console.log('Cópia concluída.');
  console.log(`Pastas criadas: ${resultado.pastasCriadas}`);
  console.log(`Arquivos copiados: ${resultado.arquivosCopiados}`);

  if (resultado.erros.length > 0) {
    console.warn('Itens que apresentaram erro:');
    resultado.erros.forEach(erro => console.warn(erro));
  }

  console.log(`Pasta criada: ${pastaCopiada.getUrl()}`);

  return pastaCopiada.getUrl();
}


function copiarConteudoRecursivamente_(
  pastaOrigem,
  pastaDestino,
  resultado
) {
  
  const arquivos = pastaOrigem.getFiles();

  while (arquivos.hasNext()) {
    const arquivo = arquivos.next();

    try {
      arquivo.makeCopy(
        arquivo.getName(),
        pastaDestino
      );

      resultado.arquivosCopiados++;

      console.log(`Arquivo copiado: ${arquivo.getName()}`);
    } catch (erro) {
      resultado.erros.push(
        `Arquivo "${arquivo.getName()}": ${erro.message}`
      );
    }
  }

  
  const subpastas = pastaOrigem.getFolders();

  while (subpastas.hasNext()) {
    const subpastaOrigem = subpastas.next();

    try {
      const subpastaDestino = pastaDestino.createFolder(
        subpastaOrigem.getName()
      );

      resultado.pastasCriadas++;

      copiarConteudoRecursivamente_(
        subpastaOrigem,
        subpastaDestino,
        resultado
      );
    } catch (erro) {
      resultado.erros.push(
        `Pasta "${subpastaOrigem.getName()}": ${erro.message}`
      );
    }
  }
}