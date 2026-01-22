class Heroi {
    constructor(tipo, ataque = 'um ataque desconhecido') {
        this.tipo = tipo;
        this.ataque = ataque;
    }

    atacar() {
        console.log(`O ${this.tipo} atacou usando ${this.ataque}`);
    }
}

// Exemplo de uso:
const heroi1 = new Heroi('Mago', 'magia de fogo');
heroi1.atacar();

const heroi2 = new Heroi('Guerreiro', 'espada lendária');
heroi2.atacar();


