import React from 'react';

export const ASCII_LOGO = `
    _    _    _  __    _    ____  _   _ 
   / \\  / \\  | |/ /   / \\  / ___|| | | |
  / _ \\/ _ \\ | ' /   / _ \\ \\___ \\| |_| |
 / ___/ ___ \\| . \\  / ___ \\ ___) |  _  |
/_/  /_/   \\_\\_|\\_\\/_/   \\_\\____/|_| |_|
                                        
 INNOVATION SPRINT 2025 v2.5.0
 INITIALIZING PROTOCOLS...
`;

export const TIMELINE_DATA = [
  { date: 'Dec 10, 2024', event: 'Announcement / Protocols Initiated', status: '[COMPLETE]' },
  { date: 'Dec 20, 2024', event: 'Team Registration Deadline', status: '[PENDING]' },
  { date: 'Jan 05, 2025', event: 'Idea Submission / Uplink', status: '[LOCKED]' },
  { date: 'Jan 15, 2025', event: 'Approval / System Greenlit', status: '[LOCKED]' },
  { date: 'Jan 30, 2025', event: 'BUILD SPRINT START', status: '[LOCKED]' },
  { date: 'Feb 02, 2025', event: 'Demo Day / Execution', status: '[LOCKED]' },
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
    - Minimum: 2 Units
    - Maximum: 7 Units
    - Requirement: Full-time employees only. No external contractors.

[2] TOOL USAGE
    - MANDATORY: AI-Assisted Development tools.
    - PROHIBITED: Traditional PowerPoint presentations. 
      (Use Gamma, Tome, or live code demos).

[3] DELIVERABLES
    - Working Prototype (v0.1 minimum)
    - Source Code Repository Access
    - 5-Minute Pitch / Demo

[4] JUDGING ALGORITHM
    - Product Utility ...... 20%
    - Innovation Factor .... 20%
    - Demo Quality ......... 20%
    - AI Integration ....... 20%
    - Collaboration ........ 20%
`;

export const TOOLS_DATA = [
  {
    role: "PRODUCT_MANAGERS",
    tools: ["Perplexity AI", "ChatGPT 4o", "Claude 3.5 Sonnet", "Jira AI"]
  },
  {
    role: "DESIGN_UNITS",
    tools: ["Readdy", "Magic Patterns", "Aura.build", "Midjourney v6"]
  },
  {
    role: "DEVELOPERS",
    tools: ["Antigravity", "Cursor IDE", "GitHub Copilot", "Cubic.dev"]
  },
  {
    role: "QA_ENGINEERS",
    tools: ["qa.tech", "AutoTest Gen", "Selenium AI", "Testim"]
  }
];