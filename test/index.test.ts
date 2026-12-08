import {expect, test} from '@oclif/test'

import cmd from '../src'

describe('apigw-model-validator', () => {
  test
  .stdout()
  .do(() => cmd.run(['--help']))
  .exit(0)
  .it('shows CLI help', ctx => {
    expect(ctx.stdout).to.contain('Validate your json object')
  })
  test
  .stdout()
  .do(() => cmd.run(['-s', 'schema/example.yaml', '--model', 'Pet', 'examples/good-payload.json']))
  .it('runs -s schema/example.yaml -m Pet examples/good-payload.json', ctx => {
    expect(ctx.stdout).to.contain('Payload passed validation')
  })
  test
  .stdout()
  .do(() => cmd.run(['-s', 'schema/example.yaml', '--model', 'Pet', 'examples/bad-payload.json']))
  .it('runs -s schema/example.yaml -m Pet examples/bad-payload.json', ctx => {
    expect(ctx.stdout).to.contain('integer')
  })
  test
  .stdout()
  .do(() => cmd.run(['-s', 'test/fixtures/format-schema.yaml', '-m', 'Contact', 'test/fixtures/invalid-email.json']))
  .it('rejects invalid email formats', ctx => {
    expect(ctx.stdout).to.contain('must match format "email"')
  })
  test
  .stderr()
  .do(() => cmd.run(['-s', 'schema/example.yaml', '--model', 'Pet', 'examples/does-not-exist-payload.json']))
  .exit(1)
  .it('exits with status 1 if payload is not provided')
  test
  .stdout()
  .do(() => cmd.run(['-s', 'schema/example.yaml', '--model', 'Pet', '--path', '/test', 'examples/bad-payload.json']))
  .exit(1)
  .it('exits with status 1 if both path and model are set')
  test
  .stdout()
  .do(() => cmd.run(['-s', 'schema/not-exist.yaml', '--model', 'Pet', 'examples/bad-payload.json']))
  .exit(1)
  .it('exits with status 1 if the schema does not exist')
})
