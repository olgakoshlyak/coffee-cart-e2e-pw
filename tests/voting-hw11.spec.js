import { test, expect } from "@playwright/test";

function getVotingMessage(age) {
  if (age >= 18) {
    return "Ви можете голосувати.";
  } else {
    return "Ви ще не можете голосувати.";
  }
}

const CannotVote = "Ви ще не можете голосувати.";
const CanVote = "Ви можете голосувати.";

test("Age 17 cannot vote", () => {
  expect(getVotingMessage(17)).toBe(CannotVote);
});

test("Age 18 can vote", () => {
  expect(getVotingMessage(18)).toBe(CanVote);
});

test("Age 19 can vote", () => {
  expect(getVotingMessage(19)).toBe(CanVote);
});

test("Age 10 cannot vote", () => {
  expect(getVotingMessage(10)).toBe(CannotVote);
});

test("Age 30 can vote", () => {
  expect(getVotingMessage(30)).toBe(CanVote);
});
