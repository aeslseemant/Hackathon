
import React from 'react';

// UPDATED URL provided by user
export const GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycby_BNDRxm0BSGTWzT9pfZrZLp09FR-EH655hjNlPphuB2x9vemj2xcgGgqwbZ_o1SJUeg/exec";

export const ASCII_LOGO = `
    _    _    _  __    _    ____  _   _ 
   / \\  / \\  | |/ /   / \\  / ___|| | | |
  / _ \\/ _ \\ | ' /   / _ \\ \\___ \\| |_| |
 / ___/ ___ \\| . \\  / ___ \\ ___) |  _  |
/_/  /_/   \\_\\_|\\_\\/_/   \\_\\____/|_| |_|
                                        
 HACKATHON v1.0.0
 INITIALIZING PROTOCOLS...
`;

export const TIMELINE_DATA = [
  { date: 'Dec 10, 2025', event: 'Announcement / Protocols Initiated', status: '[COMPLETE]' },
  { date: 'Dec 20, 2025', event: 'Team Registration Deadline', status: '[PENDING]' },
  { date: 'Jan 05, 2026', event: 'Idea Submission / Uplink', status: '[LOCKED]' },
  { date: 'Jan 15, 2026', event: 'Approval / System Greenlit', status: '[LOCKED]' },
  { date: 'Jan 30, 2026', event: 'BUILD SPRINT START', status: '[LOCKED]' },
  { date: 'Feb 02, 2026', event: 'Demo Day / Execution', status: '[LOCKED]' },
];

export const PRIZES_DATA = [
  { rank: 'CLASSIFIED', reward: '******************', extra: 'ENCRYPTED' },
  { rank: 'CLASSIFIED', reward: '******************', extra: 'ENCRYPTED' },
  { rank: 'CLASSIFIED', reward: '******************', extra: 'ENCRYPTED' },
  { rank: 'CLASSIFIED', reward: '******************', extra: 'ENCRYPTED' },
];

export const RULES_TEXT = `
> ACCESSING RESTRICTED FILE: rules.md
> DECRYPTION KEY: **********

[1] TEAM STRUCTURE
    - Minimum: 2 members
    - Maximum: 7 members
    - Requirement: Full-time employees only. No external contractors.

[2] TOOL USAGE
    - MANDATORY: AI-Assisted Development tools.
    - PROHIBITED: Traditional PowerPoint presentations. 
      (Use Gamma, Tome, or live code demos).

[3] DELIVERABLES
    - Working Prototype (v0.1 minimum)
    - Source Code Repository Access
    - 15-Minute Pitch / Demo

[4] JUDGING ALGORITHM
    - Product Utility ...... 20%
    - Innovation Factor .... 20%
    - Demo Quality ......... 20%
    - AI Integration ....... 20%
    - Collaboration ........ 20%
`;

export const TOOLS_DATA = [
  {
    role: "PRODUCT",
    tools: [
      { name: "Perplexity AI", url: "https://perplexity.ai" },
      { name: "ChatGPT 4o", url: "https://chatgpt.com" },
      { name: "Claude 3.5 Sonnet", url: "https://anthropic.com/claude" },
      { name: "Jira AI", url: "https://atlassian.com/software/jira/ai" }
    ]
  },
  {
    role: "DESIGN",
    tools: [
      { name: "Readdy", url: "https://readdy.ai" },
      { name: "Magic Patterns", url: "https://magicpatterns.com" },
      { name: "Aura.build", url: "https://aura.build" },
      { name: "Midjourney v6", url: "https://midjourney.com" }
    ]
  },
  {
    role: "DEVELOPMENT",
    tools: [
      { name: "Antigravity", url: "https://labs.google/antigravity" },
      { name: "Cursor IDE", url: "https://cursor.com" },
      { name: "GitHub Copilot", url: "https://github.com/features/copilot" },
      { name: "Cubic.dev", url: "https://cubic.dev" }
    ]
  },
  {
    role: "QA",
    tools: [
      { name: "qa.tech", url: "https://qa.tech" },
      { name: "AutoTest Gen", url: "https://algoqa.com" },
      { name: "Selenium AI", url: "https://selenium.dev" },
      { name: "Testim", url: "https://testim.io" }
    ]
  }
];
