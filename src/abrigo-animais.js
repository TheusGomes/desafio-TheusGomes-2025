class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    // Conjunto de brinquedos válidos (evita aceitar qualquer string inválida)
    this.brinquedosValidos = new Set();
    for (const animal of Object.values(this.animais)) {
      animal.brinquedos.forEach(b => this.brinquedosValidos.add(b));
    }
  }

  // -------------------------------
  // Funções auxiliares
  // -------------------------------

  // Valida se os brinquedos fornecidos são válidos e únicos
  validarBrinquedos(brinquedos) {
    const set = new Set();
    for (const b of brinquedos) {
      if (!this.brinquedosValidos.has(b) || set.has(b)) {
        return false;
      }
      set.add(b);
    }
    return true;
  }

  // Verifica se uma pessoa possui todos os brinquedos necessários
  temTodosBrinquedos(pessoaBrinquedos, brinquedosNecessarios) {
    return brinquedosNecessarios.every(b => pessoaBrinquedos.includes(b));
  }

  // Verifica se os brinquedos da pessoa correspondem (regra do gato)
  combinaBrinquedosExatos(pessoaBrinquedos, brinquedosNecessarios) {
    return (
      pessoaBrinquedos.length === brinquedosNecessarios.length &&
      this.temTodosBrinquedos(pessoaBrinquedos, brinquedosNecessarios)
    );
  }

  // -------------------------------
  // Método principal
  // -------------------------------
  encontraPessoas(brinquedosPessoa1Str, brinquedosPessoa2Str, ordemAnimaisStr) {
    const brinquedosPessoa1 = brinquedosPessoa1Str.split(',').map(b => b.trim().toUpperCase());
    const brinquedosPessoa2 = brinquedosPessoa2Str.split(',').map(b => b.trim().toUpperCase());
    const ordemAnimais = ordemAnimaisStr.split(',').map(a => a.trim());

    // Validação dos animais
    const animaisConsiderados = new Set();
    for (const animalNome of ordemAnimais) {
      if (!this.animais[animalNome] || animaisConsiderados.has(animalNome)) {
        return { erro: 'Animal inválido' };
      }
      animaisConsiderados.add(animalNome);
    }

    // Validação dos brinquedos
    if (!this.validarBrinquedos(brinquedosPessoa1) || !this.validarBrinquedos(brinquedosPessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }

    const resultados = [];
    const animaisAdotadosPorPessoa = { 'pessoa 1': 0, 'pessoa 2': 0 };

    for (const animalNome of ordemAnimais) {
      const animal = this.animais[animalNome];
      let pessoa1Apta = false;
      let pessoa2Apta = false;

      // -------------------------------
      // Regras especiais
      // -------------------------------
      if (animalNome === 'Loco') {
        // Jabuti só pode ser adotado se já houver companhia
        const temCompanhia = Object.values(animaisAdotadosPorPessoa).some(c => c > 0);
        if (temCompanhia) {
          pessoa1Apta = this.temTodosBrinquedos(brinquedosPessoa1, animal.brinquedos);
          pessoa2Apta = this.temTodosBrinquedos(brinquedosPessoa2, animal.brinquedos);
        }
      } else {
        // Para cães → precisa ter todos os brinquedos
        // Para gatos → precisa ter exatamente os brinquedos
        pessoa1Apta =
          animal.tipo === 'gato'
            ? this.combinaBrinquedosExatos(brinquedosPessoa1, animal.brinquedos)
            : this.temTodosBrinquedos(brinquedosPessoa1, animal.brinquedos);

        pessoa2Apta =
          animal.tipo === 'gato'
            ? this.combinaBrinquedosExatos(brinquedosPessoa2, animal.brinquedos)
            : this.temTodosBrinquedos(brinquedosPessoa2, animal.brinquedos);
      }

      // -------------------------------
      // Decisão de adoção
      // -------------------------------
      if (pessoa1Apta && pessoa2Apta) {
        resultados.push(`${animalNome} - abrigo`);
      } else if (pessoa1Apta && animaisAdotadosPorPessoa['pessoa 1'] < 3) {
        resultados.push(`${animalNome} - pessoa 1`);
        animaisAdotadosPorPessoa['pessoa 1']++;
      } else if (pessoa2Apta && animaisAdotadosPorPessoa['pessoa 2'] < 3) {
        resultados.push(`${animalNome} - pessoa 2`);
        animaisAdotadosPorPessoa['pessoa 2']++;
      } else {
        resultados.push(`${animalNome} - abrigo`);
      }
    }

    // Ordena alfabeticamente pelo nome do animal
    resultados.sort();
    return { lista: resultados };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
