// ─── CodeArena demo data ────────────────────────────────────────────────────
// Everything here is seed/demo data. There is no backend: profiles, XP and
// battle history are stored in the browser (localStorage). The code evaluator
// in lib/evaluate.ts is a *demo evaluator* — it runs static pattern checks
// and never executes untrusted code.

export type Difficulty = "Easy" | "Medium" | "Hard" | "Expert";
export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  category: string;
  acceptance: number;
  solves: number;
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  starter: { python: string; cpp: string; java: string; javascript: string };
  /** Keywords the demo evaluator looks for, per language-agnostic check. */
  checks: string[];
  hint: string;
}

export interface Rival {
  id: string;
  name: string;
  college: string;
  elo: number;
  level: SkillLevel;
  languages: string[];
  wins: number;
  losses: number;
  streak: number;
  color: string;
}

export interface Profile {
  name: string;
  username: string;
  college: string;
  level: SkillLevel;
  languages: string[];
  topics: string[];
  elo: number;
  xp: number;
  wins: number;
  losses: number;
  streak: number;
  solved: string[];
}

export const COLLEGES = [
  "JECRC University",
  "LNMIIT Jaipur",
  "MNIT Jaipur",
  "IIT Bombay",
  "IIT Delhi",
  "NIT Trichy",
  "BITS Pilani",
  "Delhi University",
  "VIT Vellore",
  "SRM University",
];

export const LANGUAGES = ["Python", "C++", "Java", "JavaScript"];
export const TOPICS = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Stacks & Queues",
  "Trees & Graphs",
  "Dynamic Programming",
  "Sorting & Searching",
  "Mathematics",
  "Recursion",
  "Competitive Programming",
];

export const START_ELO: Record<SkillLevel, number> = {
  Beginner: 1000,
  Intermediate: 1250,
  Advanced: 1500,
  Expert: 1750,
};

export const RIVALS: Rival[] = [
  { id: "r1", name: "Aryan Gupta", college: "IIT Bombay", elo: 1832, level: "Expert", languages: ["C++", "Python"], wins: 214, losses: 61, streak: 12, color: "#f43f5e" },
  { id: "r2", name: "Priya Sharma", college: "MNIT Jaipur", elo: 1710, level: "Expert", languages: ["Java", "Python"], wins: 188, losses: 74, streak: 8, color: "#8b5cf6" },
  { id: "r3", name: "Rohan Mehta", college: "LNMIIT Jaipur", elo: 1598, level: "Advanced", languages: ["C++"], wins: 142, losses: 58, streak: 5, color: "#22d3ee" },
  { id: "r4", name: "Sneha Patel", college: "JECRC University", elo: 1487, level: "Advanced", languages: ["Python", "JavaScript"], wins: 121, losses: 66, streak: 3, color: "#d946ef" },
  { id: "r5", name: "Arjun Singh", college: "BITS Pilani", elo: 1395, level: "Advanced", languages: ["Java", "C++"], wins: 98, losses: 52, streak: 6, color: "#22c55e" },
  { id: "r6", name: "Kavya Nair", college: "NIT Trichy", elo: 1312, level: "Intermediate", languages: ["Python"], wins: 76, losses: 41, streak: 4, color: "#f59e0b" },
  { id: "r7", name: "Vikram Yadav", college: "JECRC University", elo: 1240, level: "Intermediate", languages: ["JavaScript", "Python"], wins: 64, losses: 49, streak: 2, color: "#38bdf8" },
  { id: "r8", name: "Ananya Verma", college: "Delhi University", elo: 1158, level: "Intermediate", languages: ["Java"], wins: 51, losses: 38, streak: 1, color: "#a78bfa" },
  { id: "r9", name: "Dev Malhotra", college: "VIT Vellore", elo: 1064, level: "Beginner", languages: ["Python"], wins: 33, losses: 29, streak: 2, color: "#34d399" },
  { id: "r10", name: "Ishita Rao", college: "SRM University", elo: 987, level: "Beginner", languages: ["JavaScript"], wins: 21, losses: 24, streak: 0, color: "#fb7185" },
];

export const PROBLEMS: Problem[] = [
  {
    id: "p1", title: "Two Sum", slug: "two-sum", difficulty: "Easy", category: "Arrays",
    acceptance: 52, solves: 48210,
    statement: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9", "Only one valid answer exists."],
    starter: {
      python: "def two_sum(nums, target):\n    # Write your solution here\n    pass",
      cpp: "vector<int> twoSum(vector<int>& nums, int target) {\n    // Write your solution here\n}",
      java: "public int[] twoSum(int[] nums, int target) {\n    // Write your solution here\n}",
      javascript: "function twoSum(nums, target) {\n  // Write your solution here\n}",
    },
    checks: ["map", "dict", "hash", "unordered_map", "HashMap"],
    hint: "A hash map lets you check for target - x in O(1). One pass is enough.",
  },
  {
    id: "p2", title: "Next Greater Element", slug: "next-greater-element", difficulty: "Medium", category: "Stacks & Queues",
    acceptance: 47, solves: 21340,
    statement: "For each element, print the first strictly greater value to its right (-1 if none), space-joined. Example: input 2 1 2 4 3 gives output 4 2 4 -1 -1.",
    examples: [
      { input: "2 1 2 4 3", output: "4 2 4 -1 -1" },
      { input: "4 5 2 25", output: "5 25 25 -1" },
    ],
    constraints: ["1 <= n <= 10^5", "0 <= arr[i] <= 10^9"],
    starter: {
      python: "def next_greater(arr):\n    # Hint: monotonic decreasing stack\n    pass",
      cpp: "vector<int> nextGreater(vector<int>& arr) {\n    // Hint: monotonic decreasing stack\n}",
      java: "public int[] nextGreater(int[] arr) {\n    // Hint: monotonic decreasing stack\n}",
      javascript: "function nextGreater(arr) {\n  // Hint: monotonic decreasing stack\n}",
    },
    checks: ["stack"],
    hint: "Scan right to left with a monotonic decreasing stack. Pop everything <= current.",
  },
  {
    id: "p3", title: "Dijkstra's Shortest Path", slug: "dijkstra-shortest-path", difficulty: "Hard", category: "Trees & Graphs",
    acceptance: 38, solves: 9870,
    statement: "Given a weighted directed graph with n vertices and non-negative edge weights, find the shortest distance from source vertex 0 to every other vertex. Return -1 for unreachable vertices.",
    examples: [
      { input: "n = 5, edges = [[0,1,3],[0,2,7],[1,2,2],[1,3,4],[2,3,1]], src = 0", output: "[0, 3, 5, 6, -1]" },
    ],
    constraints: ["1 <= n <= 10^4", "0 <= edges.length <= 10^5", "All weights are non-negative."],
    starter: {
      python: "import heapq\ndef dijkstra(n, edges, src):\n    # Hint: min-heap + relaxation\n    pass",
      cpp: "vector<int> dijkstra(int n, vector<vector<int>>& edges, int src) {\n    // Hint: min-heap + relaxation\n}",
      java: "public int[] dijkstra(int n, int[][] edges, int src) {\n    // Hint: min-heap + relaxation\n}",
      javascript: "function dijkstra(n, edges, src) {\n  // Hint: min-heap + relaxation\n}",
    },
    checks: ["heap", "priority", "dist", "heapq", "PriorityQueue"],
    hint: "Always finalise the unvisited vertex with the smallest tentative distance. Dijkstra fails on negative weights.",
  },
  {
    id: "p4", title: "Valid Parentheses", slug: "valid-parentheses", difficulty: "Easy", category: "Stacks & Queues",
    acceptance: 41, solves: 39120,
    statement: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if open brackets are closed by the same type and in the correct order.",
    examples: [
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses only."],
    starter: {
      python: "def is_valid(s):\n    # Hint: use a stack\n    pass",
      cpp: "bool isValid(string s) {\n    // Hint: use a stack\n}",
      java: "public boolean isValid(String s) {\n    // Hint: use a stack\n}",
      javascript: "function isValid(s) {\n  // Hint: use a stack\n}",
    },
    checks: ["stack"],
    hint: "Push opening brackets, pop on a closing one and check it matches.",
  },
  {
    id: "p5", title: "Reverse a Linked List", slug: "reverse-linked-list", difficulty: "Easy", category: "Linked Lists",
    acceptance: 58, solves: 27650,
    statement: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }],
    constraints: ["The number of nodes is in [0, 5000]", "-5000 <= Node.val <= 5000"],
    starter: {
      python: "def reverse_list(head):\n    # Hint: three pointers prev, curr, next\n    pass",
      cpp: "ListNode* reverseList(ListNode* head) {\n    // Hint: three pointers\n}",
      java: "public ListNode reverseList(ListNode head) {\n    // Hint: three pointers\n}",
      javascript: "function reverseList(head) {\n  // Hint: three pointers\n}",
    },
    checks: ["prev", "next"],
    hint: "Walk the list once, flipping each node's next pointer to its predecessor.",
  },
  {
    id: "p6", title: "Longest Substring Without Repeating Characters", slug: "longest-substring", difficulty: "Medium", category: "Strings",
    acceptance: 35, solves: 19870,
    statement: "Given a string s, find the length of the longest substring without repeating characters.",
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with length 3.' },
      { input: 's = "bbbbb"', output: "1" },
    ],
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters, digits, symbols and spaces."],
    starter: {
      python: "def length_of_longest_substring(s):\n    # Hint: sliding window + set\n    pass",
      cpp: "int lengthOfLongestSubstring(string s) {\n    // Hint: sliding window + set\n}",
      java: "public int lengthOfLongestSubstring(String s) {\n    // Hint: sliding window + set\n}",
      javascript: "function lengthOfLongestSubstring(s) {\n  // Hint: sliding window + set\n}",
    },
    checks: ["set", "window", "map", "unordered_set"],
    hint: "Sliding window: expand right, shrink left when a character repeats.",
  },
  {
    id: "p7", title: "Maximum Subarray", slug: "maximum-subarray", difficulty: "Medium", category: "Arrays",
    acceptance: 49, solves: 24110,
    statement: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
    examples: [{ input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum 6." }],
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    starter: {
      python: "def max_sub_array(nums):\n    # Hint: Kadane's algorithm\n    pass",
      cpp: "int maxSubArray(vector<int>& nums) {\n    // Hint: Kadane's algorithm\n}",
      java: "public int maxSubArray(int[] nums) {\n    // Hint: Kadane's algorithm\n}",
      javascript: "function maxSubArray(nums) {\n  // Hint: Kadane's algorithm\n}",
    },
    checks: ["max", "curr"],
    hint: "Kadane's: keep a running sum, reset it to 0 when it goes negative.",
  },
  {
    id: "p8", title: "Binary Tree Inorder Traversal", slug: "binary-tree-inorder", difficulty: "Easy", category: "Trees & Graphs",
    acceptance: 62, solves: 22340,
    statement: "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
    examples: [{ input: "root = [1,null,2,3]", output: "[1,3,2]" }],
    constraints: ["The number of nodes is in [0, 100]", "-100 <= Node.val <= 100"],
    starter: {
      python: "def inorder(root):\n    # Hint: left, node, right\n    pass",
      cpp: "vector<int> inorderTraversal(TreeNode* root) {\n    // Hint: left, node, right\n}",
      java: "public List<Integer> inorderTraversal(TreeNode root) {\n    // Hint: left, node, right\n}",
      javascript: "function inorderTraversal(root) {\n  // Hint: left, node, right\n}",
    },
    checks: ["left", "right", "stack", "recur"],
    hint: "Inorder is left subtree, then the node, then the right subtree.",
  },
  {
    id: "p9", title: "Coin Change", slug: "coin-change", difficulty: "Medium", category: "Dynamic Programming",
    acceptance: 40, solves: 15670,
    statement: "You are given coins of different denominations and a total amount of money. Compute the fewest number of coins needed to make up that amount. If it cannot be made, return -1.",
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "11 = 5 + 5 + 1" },
      { input: "coins = [2], amount = 3", output: "-1" },
    ],
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2^31 - 1", "0 <= amount <= 10^4"],
    starter: {
      python: "def coin_change(coins, amount):\n    # Hint: dp[amount+1], dp[0] = 0\n    pass",
      cpp: "int coinChange(vector<int>& coins, int amount) {\n    // Hint: dp table\n}",
      java: "public int coinChange(int[] coins, int amount) {\n    // Hint: dp table\n}",
      javascript: "function coinChange(coins, amount) {\n  // Hint: dp table\n}",
    },
    checks: ["dp"],
    hint: "dp[x] = 1 + min(dp[x - coin]) over all coins. Unreachable stays infinity.",
  },
  {
    id: "p10", title: "Merge Intervals", slug: "merge-intervals", difficulty: "Medium", category: "Sorting & Searching",
    acceptance: 44, solves: 17420,
    statement: "Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    examples: [{ input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]" }],
    constraints: ["1 <= intervals.length <= 10^4", "intervals[i].length == 2", "0 <= start <= end <= 10^4"],
    starter: {
      python: "def merge(intervals):\n    # Hint: sort by start, then sweep\n    pass",
      cpp: "vector<vector<int>> merge(vector<vector<int>>& intervals) {\n    // Hint: sort by start, then sweep\n}",
      java: "public int[][] merge(int[][] intervals) {\n    // Hint: sort by start, then sweep\n}",
      javascript: "function merge(intervals) {\n  // Hint: sort by start, then sweep\n}",
    },
    checks: ["sort"],
    hint: "Sort by start. If the next interval overlaps the last merged one, extend it.",
  },
  {
    id: "p11", title: "Climbing Stairs", slug: "climbing-stairs", difficulty: "Easy", category: "Dynamic Programming",
    acceptance: 51, solves: 31200,
    statement: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    examples: [
      { input: "n = 2", output: "2" },
      { input: "n = 3", output: "3" },
    ],
    constraints: ["1 <= n <= 45"],
    starter: {
      python: "def climb_stairs(n):\n    # Hint: Fibonacci\n    pass",
      cpp: "int climbStairs(int n) {\n    // Hint: Fibonacci\n}",
      java: "public int climbStairs(int n) {\n    // Hint: Fibonacci\n}",
      javascript: "function climbStairs(n) {\n  // Hint: Fibonacci\n}",
    },
    checks: ["dp", "fib", "prev"],
    hint: "ways(n) = ways(n-1) + ways(n-2). It's Fibonacci in disguise.",
  },
  {
    id: "p12", title: "Trapping Rain Water", slug: "trapping-rain-water", difficulty: "Hard", category: "Arrays",
    acceptance: 36, solves: 8920,
    statement: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    examples: [{ input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" }],
    constraints: ["n == height.length", "1 <= n <= 2 * 10^4", "0 <= height[i] <= 10^5"],
    starter: {
      python: "def trap(height):\n    # Hint: two pointers, left_max / right_max\n    pass",
      cpp: "int trap(vector<int>& height) {\n    // Hint: two pointers\n}",
      java: "public int trap(int[] height) {\n    // Hint: two pointers\n}",
      javascript: "function trap(height) {\n  // Hint: two pointers\n}",
    },
    checks: ["left", "right", "max"],
    hint: "Water at i = min(maxLeft, maxRight) - height[i]. Two pointers do it in O(1) space.",
  },
  {
    id: "p13", title: "Word Ladder", slug: "word-ladder", difficulty: "Hard", category: "Trees & Graphs",
    acceptance: 32, solves: 6540,
    statement: "Given beginWord, endWord and a wordList, return the length of the shortest transformation sequence from beginWord to endWord, changing one letter at a time, with every intermediate word in wordList. Return 0 if no such sequence exists.",
    examples: [{ input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: "5", explanation: 'One shortest sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog".' }],
    constraints: ["1 <= beginWord.length <= 10", "1 <= wordList.length <= 5000", "All words are the same length."],
    starter: {
      python: "from collections import deque\ndef ladder_length(begin, end, words):\n    # Hint: BFS over one-letter neighbours\n    pass",
      cpp: "int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n    // Hint: BFS\n}",
      java: "public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n    // Hint: BFS\n}",
      javascript: "function ladderLength(beginWord, endWord, wordList) {\n  // Hint: BFS\n}",
    },
    checks: ["queue", "deque", "bfs", "visited"],
    hint: "BFS level by level from beginWord. Each level is one more word in the ladder.",
  },
];

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xp: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-blood", name: "First Blood", description: "Win your first battle.", icon: "🩸", xp: 50 },
  { id: "problem-solver", name: "Problem Solver", description: "Solve 50 problems.", icon: "🧩", xp: 100 },
  { id: "unstoppable", name: "Unstoppable", description: "Win 10 battles consecutively.", icon: "🔥", xp: 200 },
  { id: "algo-master", name: "Algorithm Master", description: "Solve 100 algorithm problems.", icon: "👑", xp: 300 },
  { id: "first-solve", name: "First Solve", description: "Solve your first problem.", icon: "✅", xp: 20 },
  { id: "speed-demon", name: "Speed Demon", description: "Win a battle in under 5 minutes.", icon: "⚡", xp: 75 },
  { id: "streak-7", name: "On Fire", description: "Reach a 7-day login streak.", icon: "📅", xp: 80 },
  { id: "college-hero", name: "College Hero", description: "Top the college leaderboard.", icon: "🏆", xp: 150 },
  { id: "night-owl", name: "Night Owl", description: "Solve a problem after midnight.", icon: "🦉", xp: 30 },
  { id: "rival-slayer", name: "Rival Slayer", description: "Beat a rival rated 200+ above you.", icon: "⚔️", xp: 120 },
  { id: "marathon", name: "Marathon", description: "Solve 5 problems in one day.", icon: "🏃", xp: 90 },
  { id: "perfectionist", name: "Perfectionist", description: "Solve a Hard problem on the first try.", icon: "💎", xp: 150 },
];

export const POSTS = [
  { id: "post1", author: "Aryan Gupta", college: "IIT Bombay", elo: 1832, time: "2h ago", text: "Just hit 1800 Elo! The Dijkstra battle was brutal — heap discipline wins games. Who wants a rematch?", likes: 47 },
  { id: "post2", author: "Priya Sharma", college: "MNIT Jaipur", elo: 1710, time: "5h ago", text: "Monotonic stacks finally clicked for me. Next Greater Element in O(n) feels like a superpower.", likes: 32 },
  { id: "post3", author: "Rohan Mehta", college: "LNMIIT Jaipur", elo: 1598, time: "1d ago", text: "JECRC vs LNMIIT college battle this Friday. Bring your best DP — we are not losing at home.", likes: 58 },
  { id: "post4", author: "Sneha Patel", college: "JECRC University", elo: 1487, time: "1d ago", text: "Solved 50 problems today — Problem Solver badge unlocked! 🎉", likes: 41 },
  { id: "post5", author: "Kavya Nair", college: "NIT Trichy", elo: 1312, time: "2d ago", text: "Anyone up for a 1v1 on graphs? I need revenge after that Word Ladder loss.", likes: 19 },
];

/** Elo update with K=32. Returns [newRatingA, newRatingB]. */
export function eloUpdate(a: number, b: number, aWon: boolean, k = 32): [number, number] {
  const expectedA = 1 / (1 + Math.pow(10, (b - a) / 400));
  const expectedB = 1 - expectedA;
  const scoreA = aWon ? 1 : 0;
  return [Math.round(a + k * (scoreA - expectedA)), Math.round(b + k * ((1 - scoreA) - expectedB))];
}

export function levelForElo(elo: number): string {
  if (elo >= 1700) return "Expert";
  if (elo >= 1400) return "Advanced";
  if (elo >= 1150) return "Intermediate";
  return "Beginner";
}

export const DIFF_COLOR: Record<Difficulty, string> = {
  Easy: "text-emerald-400",
  Medium: "text-amber-400",
  Hard: "text-rose-400",
  Expert: "text-fuchsia-400",
};
