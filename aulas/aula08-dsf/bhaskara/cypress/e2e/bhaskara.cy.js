describe('Bhaskara (E2E)', () => {
    beforeEach(() => {
        cy.visit('/'); // baseUrl + '/'
    });

    it('calcula raízes reais para a=1, b=-3, c=2', () => {
        cy.get('[data-testid="input-a"]').clear().type('1');
        cy.get('[data-testid="input-b"]').clear().type('-3');
        cy.get('[data-testid="input-c"]').clear().type('2');

        cy.contains('button', /calcular/i).click();

        cy.get('[aria-label="resultado"]')
            .should('contain', 'Δ = 1')
            .and('contain', 'x1 = 2')
            .and('contain', 'x2 = 1');
    });

    it('equação linear quando a=0 (b=2, c=-4 => x=2)', () => {
        cy.get('[data-testid="input-a"]').clear().type('0');
        cy.get('[data-testid="input-b"]').clear().type('2');
        cy.get('[data-testid="input-c"]').clear().type('-4');

        cy.contains('button', /calcular/i).click();

        cy.get('[aria-label="resultado"]')
            .should('contain', 'Equação linear')
            .and('contain', 'x = 2');
    });

    it('sem raízes reais quando Δ < 0 (1,0,1)', () => {
        cy.get('[data-testid="input-a"]').clear().type('1');
        cy.get('[data-testid="input-b"]').clear().type('0');
        cy.get('[data-testid="input-c"]').clear().type('1');

        cy.contains('button', /calcular/i).click();

        cy.get('[aria-label="resultado"]').should('contain', 'Sem raízes reais');
    });

    it('mostra mensagem para valores inválidos', () => {
        cy.get('[data-testid="input-a"]').clear().type('x');
        cy.get('[data-testid="input-b"]').clear().type('y');
        cy.get('[data-testid="input-c"]').clear().type('z');

        cy.contains('button', /calcular/i).click();

        cy.get('[aria-label="resultado"]').should('contain', 'Não é equação válida');
    });
});