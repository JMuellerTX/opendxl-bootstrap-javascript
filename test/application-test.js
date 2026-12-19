'use strict'
/* eslint no-unused-expressions: "off" */ // for chai expect assertions

const expect = require('chai').expect
const Application = require('..').Application

describe('Application', function () {
  context('.destroy', function () {
    it('should invoke callback even when no client exists', function (done) {
      const app = new Application('/nonexistent', 'app.config')
      app.destroy(function () {
        done()
      })
    })

    it('should destroy the client only once and clear running state', function () {
      const app = new Application('/nonexistent', 'app.config')
      let destroyCalls = 0
      app._running = true
      app._dxlClient = {
        destroy: function (cb) {
          destroyCalls++
          if (cb) { cb() }
        }
      }
      let firstCb = false
      let secondCb = false
      app.destroy(function () { firstCb = true })
      app.destroy(function () { secondCb = true })
      expect(destroyCalls).to.equal(1)
      expect(firstCb).to.be.true
      expect(secondCb).to.be.true
      expect(app._dxlClient).to.be.null
      expect(app._running).to.be.false
    })
  })

  context('.run', function () {
    it('should reset running state if loading configuration fails', function () {
      const app = new Application('/nonexistent', 'app.config')
      expect(function () { app.run() }).to.throw()
      expect(app._running).to.be.false
    })
  })
})
