import test from 'node:test'
import assert from 'node:assert/strict'
import {sessionPortal} from '../src/api/sessionPortal.js'
test('portal host takes precedence over another cached role',()=>{
 assert.equal(sessionPortal('expert.garbhika.com','/expert',{role:'mother'}),'expert')
 assert.equal(sessionPortal('admin.garbhika.com','/',{role:'expert'}),'admin')
 assert.equal(sessionPortal('localhost','/admin',{role:'mother'}),'admin')
 assert.equal(sessionPortal('localhost','/dashboard',{role:'mother'}),'mother')
 assert.equal(sessionPortal('localhost','/expert',null),'expert')
})
