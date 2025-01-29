let chai, chaiHttp, sinon, app, expect;

before(async () => {
  // Dynamically import modules
  const chaiModule = await import('chai');
  const chaiHttpModule = await import('chai-http');
  const sinonModule = await import('sinon');

  // Assign imported modules
  chai = chaiModule.default || chaiModule;
  chaiHttp = chaiHttpModule.default || chaiHttpModule;
  sinon = sinonModule.default || sinonModule;

  // Import the app
  app = (await import('../dist/index.js')).default; // Adjust the path to your app

  // Extract expect from chai
  expect = chai.expect;

  // Use chai-http for HTTP requests
  chai.use(chaiHttp);  // Ensure this is done after the dynamic import
});

describe('GET /getPromosData', () => {
  it('should return promotions data successfully', (done) => {
    chai.request(app)  // Should now be available after chai.use(chaiHttp)
      .get('/getPromosData')
      .end((err, res) => {
        if (err) return done(err);

        // Assertions
        expect(res).to.have.status(200);
        expect(res.body).to.be.an('object');
        expect(res.body.DateDeb).to.be.a('string');
        expect(res.body.DateFin).to.be.a('string');
        expect(res.body.Promos).to.be.an('array');
        
        // Add more checks for specific structure
        done();
      });
  });
});
