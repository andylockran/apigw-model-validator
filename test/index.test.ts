import {captureOutput} from '@oclif/test'
import assert from 'node:assert/strict'

import cmd from '../src'

const run = async (args: string[]) => captureOutput(async () => cmd.run(args, process.cwd()))

describe('apigw-model-validator', () => {
  it('shows CLI help', async () => {
    const {stdout} = await run(['--help'])
    assert.ok(stdout.includes('Validate your json object'))
  })

  it('runs -s schema/example.yaml -m Pet examples/good-payload.json', async () => {
    const {stdout} = await run(['-s', 'schema/example.yaml', '--model', 'Pet', 'examples/good-payload.json'])
    assert.ok(stdout.includes('Payload passed validation'))
  })

  it('runs -s schema/example.yaml -m Pet examples/bad-payload.json', async () => {
    const {stdout} = await run(['-s', 'schema/example.yaml', '--model', 'Pet', 'examples/bad-payload.json'])
    assert.ok(stdout.includes('integer'))
  })

  it('rejects invalid email formats', async () => {
    const {stdout} = await run(['-s', 'test/fixtures/format-schema.yaml', '-m', 'Contact', 'test/fixtures/invalid-email.json'])
    assert.ok(stdout.includes('must match format "email"'))
  })

  it('exits with status 1 if payload is not provided', async () => {
    const {error} = await run(['-s', 'schema/example.yaml', '--model', 'Pet', 'examples/does-not-exist-payload.json'])
    assert.equal(error?.oclif?.exit, 1)
  })

  it('exits with status 1 if both path and model are set', async () => {
    const {error} = await run(['-s', 'schema/example.yaml', '--model', 'Pet', '--path', '/test', 'examples/bad-payload.json'])
    assert.equal(error?.oclif?.exit, 1)
  })

  it('exits with status 1 if the schema does not exist', async () => {
    const {error} = await run(['-s', 'schema/not-exist.yaml', '--model', 'Pet', 'examples/bad-payload.json'])
    assert.equal(error?.oclif?.exit, 1)
  })
})
