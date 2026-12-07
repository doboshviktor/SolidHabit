describe('SolidHabit user journeys', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/auth/login', {
      success: true,
      user: { id: 1, name: 'Pes_Patron', nickname: 'Pes_Patron', balance: 1500 },
    });
    cy.intercept('GET', '**/api/habits', [{ id: 1, title: 'Morning run', completed: false }]);
    cy.intercept('GET', '**/api/habits/history', []);
    cy.intercept('POST', '**/api/habits/history', {});
    cy.intercept('GET', '**/api/proofs', []);
    cy.intercept('GET', '**/api/marketplace', [
      { id: 1, title: 'Spotify Playlist', price: 200, secret: 'Focus music' },
      { id: 2, title: 'Workout Plan', price: 200, secret: 'Three exercises' },
    ]);
    cy.intercept('GET', '**/api/users', [{ id: 2, name: 'Bodkats', nickname: 'Bodkats' }]);
    cy.intercept('GET', '**/api/users/2', { id: 2, name: 'Bodkats', nickname: 'Bodkats' });
    cy.intercept('GET', '**/api/users/2/history', []);
    cy.visit('/');
    cy.clearLocalStorage();
    cy.reload();
  });

  const login = () => {
    cy.get('input[placeholder="Name"]').type('Pes_Patron');
    cy.get('input[placeholder="Password"]').type('123');
    cy.get('form').contains('button', 'Sign In').click();
    cy.location('pathname').should('eq', '/dashboard');
  };

  it('redirects guests and lets them sign in and out', () => {
    cy.visit('/marketplace');
    cy.location('pathname').should('eq', '/');
    login();
    cy.get('header').contains('button', 'Pes_Patron').click();
    cy.contains('button', 'Logout').click();
    cy.location('pathname').should('eq', '/');
  });

  it('adds, completes, and deletes a habit', () => {
    login();
    cy.contains('button', '+ Add Habit').click();
    cy.get('input[placeholder="New habit title..."]').type('Read a book');
    cy.get('form').contains('button', 'Add Habit').click();
    cy.contains('Read a book').click();
    cy.contains('+50 Nyavchuku').should('be.visible');
    cy.contains('Read a book').closest('[class*="habitCard"]').find('button[aria-label="Delete habit"]').click();
    cy.contains('Read a book').should('not.exist');
  });

  it('searches and buys an item', () => {
    login();
    cy.contains('a', 'Marketplace').click();
    cy.get('input[placeholder="Search items..."]').type('Spotify');
    cy.get('[class*="cardsGrid"]').contains('Spotify Playlist').click();
    cy.get('[class*="purchasedGrid"]').contains('Spotify Playlist').should('be.visible');
    cy.get('[class*="purchasedGrid"]').contains('Focus music').should('be.visible');
    cy.get('[class*="balanceNumber"]').should('contain', '1300');
  });

  it('opens a friend profile from Network', () => {
    login();
    cy.contains('a', 'Network').click();
    cy.get('input[placeholder="Search users..."]').type('Bodkats');
    cy.get('[class*="usersList"]').contains('Bodkats').click();
    cy.location('pathname').should('eq', '/profile/2');
    cy.contains('Profile of Bodkats').should('be.visible');
  });

  it('shows an error when sign in fails', () => {
    cy.intercept('POST', '**/api/auth/login', { statusCode: 401, body: {} });
    cy.get('input[placeholder="Name"]').type('wrong');
    cy.get('input[placeholder="Password"]').type('wrong');
    cy.get('form').contains('button', 'Sign In').click();
    cy.contains('Invalid name or password').should('be.visible');
    cy.location('pathname').should('eq', '/');
  });

  it('cancels adding a habit and opens previous statistics', () => {
    login();
    cy.contains('button', '+ Add Habit').click();
    cy.get('input[placeholder="New habit title..."]').type('Do not save');
    cy.contains('button', 'Cancel').click();
    cy.contains('Do not save').should('not.exist');
    cy.contains('button', 'See previous stats').click();
    cy.contains('All Time Discipline History').should('be.visible');
    cy.contains('button', 'Close').click();
    cy.contains('All Time Discipline History').should('not.exist');
  });

  it('filters items without buying unrelated ones', () => {
    login();
    cy.contains('a', 'Marketplace').click();
    cy.get('input[placeholder="Search items..."]').type('Spotify');
    cy.get('[class*="cardsGrid"]').contains('Spotify Playlist').should('be.visible');
    cy.get('[class*="cardsGrid"]').contains('Workout Plan').should('not.exist');
    cy.get('[class*="purchasedGrid"]').contains('Spotify Playlist').should('not.exist');
  });

  it('keeps another user profile read-only', () => {
    login();
    cy.visit('/profile/2');
    cy.contains('Profile of Bodkats').should('be.visible');
    cy.get('input[placeholder="Full Name"]').should('be.disabled');
    cy.get('input[placeholder="Nickname"]').should('be.disabled');
  });
});
