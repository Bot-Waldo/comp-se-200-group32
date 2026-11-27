import { expect } from 'chai'
import add from '../src/add.js'

describe('add', () => {
  it('adds two positive numbers', () => {
    expect(add(6, 4)).to.equal(10)
  })

  it('adds negative numbers', () => {
    expect(add(-2, -3)).to.equal(-5)
  })
})
