const limpiarCadena = (valor) => {
  if (typeof valor !== 'string') return valor;

  return valor
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/\bon\w+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/\bon\w+\s*=\s*[^\s>]+/gi, '');
};

const sanearDato = (dato) => {
  if (Array.isArray(dato)) {
    return dato.map((item) => sanearDato(item));
  }

  if (dato && typeof dato === 'object') {
    const limpio = {};
    for (const [clave, valor] of Object.entries(dato)) {
      limpio[clave] = sanearDato(valor);
    }
    return limpio;
  }

  return limpiarCadena(dato);
};

function protegerContraXss(req, res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = sanearDato(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = sanearDato(req.query);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = sanearDato(req.params);
  }
  next();
}

module.exports = { protegerContraXss, limpiarCadena };