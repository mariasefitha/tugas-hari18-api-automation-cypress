describe('API Automation Reqres.in', () => {

  // ✅ Positive test cases
  it('GET list users', () => {
    cy.request('GET', '/api/users?page=2')
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.data).to.have.length(6)
      })
  })

  it('GET single user', () => {
    cy.request('GET', '/api/users/2')
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.data.id).to.eq(2)
      })
  })

  it('POST register user (valid)', () => {
    cy.request('POST', '/api/register', {
      email: 'eve.holt@reqres.in',
      password: 'pistol'
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('id')
      expect(response.body).to.have.property('token')
    })
  })

  it('POST login user (valid)', () => {
    cy.request('POST', '/api/login', {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('token')
    })
  })

  it('PUT update user', () => {
    cy.request('PUT', '/api/users/2', {
      name: 'Maria QA',
      job: 'Automation Engineer'
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body.name).to.eq('Maria QA')
      expect(response.body.job).to.eq('Automation Engineer')
    })
  })

  it('PATCH update user', () => {
    cy.request('PATCH', '/api/users/2', {
      job: 'Senior QA'
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body.job).to.eq('Senior QA')
    })
  })

  it('DELETE user', () => {
    cy.request('DELETE', '/api/users/2')
      .then((response) => {
        expect(response.status).to.eq(204)
      })
  })


  // ❌ Negative test cases
  it('POST register user (missing password → 400)', () => {
    cy.request({
      method: 'POST',
      url: '/api/register',
      body: {
        email: 'eve.holt@reqres.in'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(400)
      expect(response.body.error).to.eq('Missing password')
    })
  })

  it('POST login user (missing password → 400)', () => {
    cy.request({
      method: 'POST',
      url: '/api/login',
      body: {
        email: 'eve.holt@reqres.in'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(400)
      expect(response.body.error).to.eq('Missing password')
    })
  })

})
