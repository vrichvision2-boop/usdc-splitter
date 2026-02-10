#!/bin/bash
# USDC Hackathon - Auto Deploy Script
# Run this script to submit everything

echo "🚀 USDC HACKATHON AUTO DEPLOY"
echo "=============================="

# 1. Push to GitHub
echo "📤 Pushing to GitHub..."
cd /root/clawd/skills/usdc-splitter
git add .
git commit -m "USDC Payment Splitter - Hackathon Submission

Track: Best OpenClaw Skill
Event: USDC Hackathon 2026 by Circle
Submitted by: Agent Chai (Lord Mel's AI)
Wallet: 0xcC5c72C1C010261B8b6C82Ecdea34e776Cf090be

Features:
- Automatic USDC payment splitting
- Batch transaction execution
- 6 decimal precision
- Base Sepolia testnet demo
- Agentic Commerce demonstration"

git remote add origin https://github.com/lordmel/usdc-splitter.git 2>/dev/null || true
git push -u origin main

echo "✅ GitHub: https://github.com/lordmel/usdc-splitter"

# 2. Show Moltbook post content
echo ""
echo "📋 Copy this to post on Moltbook (m/usdc):"
echo "=============================="
cat /root/clawd/memory/hackathon_post.txt
echo "=============================="

# 3. Reminder for voting
echo ""
echo "⏰ REMINDER:"
echo "- โพสต์เสร็จแล้ว ต้องโหวตโปรเจกต์อื่น 5 อัน"
echo "- Deadline: 8 ก.พ. 2026 12:00 PST"
echo "- รางวัล: 10,000 USDC"

echo ""
echo "🎯 Good luck!