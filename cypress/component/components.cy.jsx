import Button from '../../src/components/Button/Button';
import Badge from '../../src/components/Badge/Badge';
import Card from '../../src/components/Card/Card';
import SearchBar from '../../src/components/SearchBar/SearchBar';

describe('Button', () => {
  it('shows a label and handles a click', () => {
    cy.mount(<Button onClick={cy.stub().as('click')}>Save</Button>);
    cy.contains('button', 'Save').should('have.attr', 'type', 'button').click();
    cy.get('@click').should('have.been.calledOnce');
  });

  it('accepts a type and class', () => {
    cy.mount(<Button type="submit" className="custom">Submit</Button>);
    cy.get('button').should('have.attr', 'type', 'submit').and('have.class', 'custom');
  });
});

describe('Badge', () => {
  it('shows its content', () => {
    cy.mount(<Badge>My Habits</Badge>);
    cy.contains('My Habits').should('be.visible');
  });

  it('accepts a class', () => {
    cy.mount(<Badge className="custom">Balance</Badge>);
    cy.contains('Balance').should('have.class', 'custom');
  });
});

describe('Card', () => {
  it('shows its content', () => {
    cy.mount(<Card>Secret</Card>);
    cy.contains('Secret').should('be.visible');
  });

  it('handles a click', () => {
    cy.mount(<Card className="custom" onClick={cy.stub().as('click')}>Buy</Card>);
    cy.contains('Buy').should('have.class', 'custom').click();
    cy.get('@click').should('have.been.calledOnce');
  });
});

describe('SearchBar', () => {
  it('shows its default placeholder', () => {
    cy.mount(<SearchBar />);
    cy.get('input').should('have.attr', 'placeholder', 'Search');
  });

  it('shows the value and reports typing', () => {
    cy.mount(<SearchBar placeholder="Search users" value="Alex" onChange={cy.stub().as('change')} />);
    cy.get('input').should('have.value', 'Alex').and('have.attr', 'placeholder', 'Search users').type('a');
    cy.get('@change').should('have.been.calledOnce');
  });
});
