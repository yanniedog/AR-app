import assert from 'node:assert/strict';
import test from 'node:test';
import {dragFinancialList} from './paired_financial_drag.mjs';

test('starts and releases inside the real list and holds at its endpoint', () => {
  const body = {pkg:'com.eyex.australianrates', scrollable:true, cls:'ScrollView', bounds:[0,755,720,1392]};
  let command;
  const drag = dragFinancialList([body],[720,1600],'up',0.12,value => { command = value; });
  assert.ok(drag.first > body.bounds[1] && drag.last < body.bounds[3]);
  assert.equal(drag.last - drag.first,192);
  assert.ok(command.includes(`MOVE 360 ${drag.last} && sleep 0.12 && input motionevent UP 360 ${drag.last}`));
  assert.throws(() => dragFinancialList([body,body],[720,1600],'up',0.12,() => {}),/unique/);
});
