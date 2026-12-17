import test from 'node:test';
import assert from 'node:assert/strict';
import { EPISODE_LIST, ALL_STORIES } from './curriculum';

test('curriculum contains 2 episodes with 7 stories each (14 total)', () => {
  assert.equal(EPISODE_LIST.length, 2);
  assert.equal(EPISODE_LIST[0].stories.length, 7);
  assert.equal(EPISODE_LIST[1].stories.length, 7);
  assert.equal(ALL_STORIES.length, 14);
});

test('all 14 stories have complete 5-step content and 10-part teacher scripts', () => {
  const seenIds = new Set<string>();
  for (const story of ALL_STORIES) {
    assert.ok(!seenIds.has(story.id), `Duplicate id: ${story.id}`);
    seenIds.add(story.id);

    assert.ok(story.title.length > 0);
    assert.ok(story.hook.questionTitle.length > 0);
    assert.ok(story.hook.scenario.length >= 2);
    assert.ok(story.guess.options.length === 3);
    assert.ok(story.reveal.facts.length === 3);
    assert.ok(story.economy.mechanism.length >= 3);
    assert.ok(story.economy.stakeholders.length >= 2);
    assert.ok(story.takeaway.oneLiner.length > 0);

    const ts = story.teacherScript;
    assert.ok(ts.opening.length > 20);
    assert.ok(ts.dailyQuestion.length > 20);
    assert.ok(ts.expectedAnswers.length >= 3);
    assert.ok(ts.teacherReaction.length > 15);
    assert.ok(ts.caseExplanation.length > 40);
    assert.ok(ts.principleExplanation.length > 20);
    assert.ok(ts.visualGuide.length > 30);
    assert.ok(ts.cautionNote.length > 20);
    assert.ok(ts.curriculumLink.length > 10);
    assert.ok(ts.closingBridge.length > 20);
  }
});
