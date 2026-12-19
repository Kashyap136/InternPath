import assert from 'node:assert/strict';
import test from 'node:test';
import {
  adminDecisionBodySchema as decision,
  listApplicationsQuerySchema as listing,
  createApplicationSchema as application,
} from '../src/modules/applications/application.validation';

test('rejections require a substantive reason', () => {
  for (const reason of [undefined, '', '  \t', 'x'.repeat(501)]) {
    assert.equal(decision.safeParse({ status: 'REJECTED', reason }).success, false);
  }
  assert.equal(decision.parse({ status: 'REJECTED', reason: ' Missing evidence ' }).reason, 'Missing evidence');
});

test('reviewers may approve without a reason but cannot accept on behalf of a student', () => {
  assert.ok(decision.safeParse({ status: 'APPROVED' }).success);
  assert.equal(decision.safeParse({ status: 'ACCEPTED' }).success, false);
});

test('listing defaults to the first page and caps results at 100', () => {
  assert.deepEqual(listing.parse({ query: {} }).query, { page: 1, limit: 20 });
  assert.equal(listing.parse({ query: { limit: '100' } }).query.limit, 100);
  assert.equal(listing.safeParse({ query: { limit: '101' } }).success, false);
});

test('interest statements allow exactly 2000 characters', () => {
  const body = { programId: 'cjld2cjxh0000qzrmn831i7rn', statementOfInterest: 'x'.repeat(2000) };
  assert.ok(application.safeParse({ body }).success);
  body.statementOfInterest += 'x';
  assert.equal(application.safeParse({ body }).success, false);
});
