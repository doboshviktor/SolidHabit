import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthContext } from '../../src/context/auth-context-def';
import Header from '../../src/components/Header/Header';
import ProtectedRoute from '../../src/components/ProtectedRoute';

describe('Header', () => {
  it('shows sign in for guests', () => {
    cy.mount(<AuthContext.Provider value={{ isAuthenticated: false }}><MemoryRouter><Header /></MemoryRouter></AuthContext.Provider>);
    cy.contains('Sign In').should('be.visible');
    cy.contains('a', 'SolidHabit').should('have.attr', 'href', '/');
    cy.contains('Marketplace').should('not.exist');
  });

  it('opens the menu and closes it on an outside click', () => {
    cy.mount(<AuthContext.Provider value={{ isAuthenticated: true, user: { nickname: 'Alex' } }}><MemoryRouter><Header /></MemoryRouter></AuthContext.Provider>);
    cy.contains('a', 'SolidHabit').should('have.attr', 'href', '/dashboard');
    cy.contains('button', 'Alex').click();
    cy.contains('My Profile').should('have.attr', 'href', '/profile');
    cy.get('body').trigger('mousedown', { force: true });
    cy.contains('My Profile').should('not.exist');
  });

  it('logs out', () => {
    cy.mount(<AuthContext.Provider value={{ isAuthenticated: true, user: { name: 'Alex' }, logout: cy.stub().as('logout') }}><MemoryRouter><Header /></MemoryRouter></AuthContext.Provider>);
    cy.contains('button', 'Alex').click();
    cy.contains('button', 'Logout').click();
    cy.get('@logout').should('have.been.calledOnce');
    cy.contains('My Profile').should('not.exist');
  });
});

describe('ProtectedRoute', () => {
  it('redirects guests to sign in', () => {
    cy.mount(
      <AuthContext.Provider value={{ isAuthenticated: false }}>
        <MemoryRouter initialEntries={['/profile']}>
          <Routes>
            <Route path="/" element={<p>Sign in page</p>} />
            <Route path="/profile" element={<ProtectedRoute><p>Private profile</p></ProtectedRoute>} />
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>
    );
    cy.contains('Sign in page').should('be.visible');
    cy.contains('Private profile').should('not.exist');
  });

  it('shows the page for a signed-in user', () => {
    cy.mount(<AuthContext.Provider value={{ isAuthenticated: true }}><MemoryRouter><ProtectedRoute><p>Private profile</p></ProtectedRoute></MemoryRouter></AuthContext.Provider>);
    cy.contains('Private profile').should('be.visible');
  });
});
