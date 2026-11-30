import { describe, expect, it, test } from 'vitest'
import { sayHello } from '../src'
import { ERROR_MESSAGES } from '../src/assets/error-message'

describe('testing sayHello.fn', () => {
  it("should return 'Hello BOB' when 'sayHello' fn is called", () => {
    const result = sayHello('bob')
    expect(result).toBe('Hello BOB')
  })

  it.each([
    [12, 'this is a number'],
    [null, 'this is a null value'],
    [undefined, 'this is an undefined'],
    [{name: 'test'}, 'object passed'],
    [['bob', 'mary'], 'array passed']
  ])(`throw error: %s, %s. Error message: ${ERROR_MESSAGES.stringError}`, (input: unknown, _description: string) => {
    expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError)
  })
  // it("should throw an error if I provide a number", ()=>{
  //     expect(() => sayHello(12)).toThrow(ERROR_MESSAGES.stringError)
  // })

  // it("should throw an error if I provide a object", ()=>{
  //     expect(() => sayHello({name: 'Success', address: 'Nigga Zone'})).toThrow(ERROR_MESSAGES.stringError)
  // })

  // it("should throw an error if I provide a array value", ()=>{
  //     expect(() => sayHello(['Success', 'Nigga Zone'])).toThrow(ERROR_MESSAGES.stringError)
  // })

  // it("should throw an error if I provide a boolean value", ()=>{
  //     expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError)
  // })
})
