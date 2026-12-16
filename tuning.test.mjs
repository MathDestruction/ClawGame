import test from 'node:test'
import assert from 'node:assert/strict'
import {stickPose,gripLimit,RenderBudget} from './tuning.mjs'

test('shaft meets knob at every angle, including full diagonal',()=>{
  for(const x of [-1,0,1]) for(const y of [-1,0,1]){
    const {dx,dy,length,angle}=stickPose(x,y)
    assert.ok(Math.abs(34*length*Math.sin(angle)-dx)<1e-8)
    assert.ok(Math.abs(34*length*Math.cos(angle)+dy-34)<1e-8)
  }
})
test('centering and friction improve retention symmetrically',()=>{
  assert.ok(gripLimit(.6,0,1)>gripLimit(.6,.4,1))
  assert.ok(gripLimit(.8,0,1)>gripLimit(.4,0,1))
  assert.equal(gripLimit(.6,-.4,1),gripLimit(.6,.4,1))
})
test('isolated stalls do not reduce quality, repeated stalls respect floor',()=>{
  const budget=new RenderBudget()
  budget.update(.1)
  for(let i=0;i<89;i++)budget.update(1/60)
  assert.equal(budget.cap,2)
  for(let i=0;i<90;i++)budget.update(1/30)
  assert.equal(budget.cap,1.5)
  for(let i=0;i<180;i++)budget.update(1/30)
  assert.equal(budget.cap,1.25)
})
