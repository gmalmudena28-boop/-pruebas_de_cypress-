describe('Pruebas de la pagina TODO', () => {
  it('Comprobar las tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("Sacar al perro{enter}")
  })



it('Comprobar las tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("Comprar el pan{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
  })


  it('Comprobar las tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("Hacer tarea 1{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()

  })

it('Comprobar las tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("Realizar la 2{enter}")
    cy.get('.selected')
  
  })


 it('Comprobar las tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("La tarea 3{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()

  })

 it('Comprobar las tareas', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("Realizar la tarea 4{enter}")
  })







})

