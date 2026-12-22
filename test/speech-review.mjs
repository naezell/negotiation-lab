import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const review=Function(html.slice(html.indexOf('function speechReview('),html.indexOf('function livePractice('))+';return speechReview')()
const text='Um, what would make the proposed renewal work for you?'
const r=review([{text,voice:{transcript:text,seconds:5}},{text:'It sounds like you need flexibility.'},{text:'If we extend, can you reduce the rate?'}])
assert.equal(r.wpm,120);assert.equal(r.asks,1);assert.equal(r.reflections,1);assert.equal(r.trades,1);assert.equal(r.fillers,1)
assert.equal(review([{text}]).wpm,null)
assert.equal(review([{text,voice:{transcript:text,seconds:NaN}}]).wpm,null)
