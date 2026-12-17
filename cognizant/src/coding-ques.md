# Cognizant Preparation – Java DSA Questions

A collection of Java programming and problem-solving questions practiced for Cognizant campus placement preparation.

This repository contains solutions covering Arrays, Strings, HashMap, HashSet, Searching, Recursion, Number Manipulation, and Basic Programming.

Each problem includes:
- Problem statement
- Java solution
- Example
- Approach
- Time and space complexity

---

## Table of Contents

| # | Problem | Topic |
|---|---|---|
| 1 | Arctic Temperature Tracker | Arrays |
| 2 | Count Names | Strings |
| 3 | Frequency Weighted ASCII Sum | HashMap, Strings |
| 4 | Array Sum | Arrays |
| 5 | Fibonacci Number | Recursion |
| 6 | Character Frequency | HashMap, Strings |
| 7 | Palindrome Number | Mathematics |
| 8 | Remove Duplicates from Array | HashSet, Arrays |
| 9 | Reverse a Number | Mathematics |
| 10 | Second Largest Element | Arrays |
| 11 | Square Root Using Binary Search | Binary Search |
| 12 | String Pattern Matching | Strings |
| 13 | Valid Password | Strings |

---

## 1. Arctic Temperature Tracker

**File:** `ArcticTemperatureTracker.java`

**Problem Statement:**

Given an array of temperatures, find the length of the longest strictly decreasing contiguous sequence.

If the maximum decreasing sequence has a length less than 3, return 0.

**Example:**

Input:
```text
6
9 7 5 6 4 2
```

Output:
```text
3
```

**Java Solution:**

```java
import java.util.*;

public class ArcticTemperatureTracker {

    static int longestDrop(int[] A, int n) {

        if (n == 0) {
            return 0;
        }

        int max = 1;
        int curr = 1;

        for (int i = 1; i < n; i++) {

            if (A[i] < A[i - 1]) {
                curr++;
            } else {
                curr = 1;
            }

            if (curr > max) {
                max = curr;
            }
        }

        if (max < 3) {
            return 0;
        }

        return max;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        int[] A = new int[n];

        for (int i = 0; i < n; i++) {
            A[i] = sc.nextInt();
        }

        System.out.println(longestDrop(A, n));
    }
}
```

**Approach:**

- Maintain `curr` to track the current decreasing sequence.
- Maintain `max` to store the longest decreasing sequence.
- If the current element is smaller than the previous element, increment `curr`.
- Otherwise, reset `curr` to 1.
- Return 0 if the longest sequence is shorter than 3.

**Complexity:**
- Time: O(n)
- Space: O(1)

**Pattern:** Contiguous sequence / Single-pass array traversal.

---

## 2. Count Names

**File:** `CountNames.java`

**Problem Statement:**

Given an array of names, count names that satisfy all the following conditions:

1. Length must be at least 4.
2. The name must start with a vowel.
3. The name must end with a consonant.
4. The comparison should be case-insensitive.

**Example:**

Input:
```text
["Aman", "Rohit", "Anita", "Esha", "Omar", "Uma"]
```

Output:
```text
2
```

**Java Solution:**

```java
import java.util.*;

public class CountNames {

    static int countNames(String[] names) {

        int count = 0;

        for (String name : names) {

            if (name.length() < 4) {
                continue;
            }

            char first = Character.toLowerCase(name.charAt(0));

            char last = Character.toLowerCase(
                name.charAt(name.length() - 1)
            );

            boolean startsWithVowel =
                first == 'a' || first == 'e' ||
                first == 'i' || first == 'o' ||
                first == 'u';

            boolean endsWithVowel =
                last == 'a' || last == 'e' ||
                last == 'i' || last == 'o' ||
                last == 'u';

            if (startsWithVowel && !endsWithVowel) {
                count++;
            }
        }

        return count;
    }

    public static void main(String[] args) {

        String[] names = {
            "Aman", "Rohit", "Anita",
            "Esha", "Omar", "Uma"
        };

        System.out.println(countNames(names));
    }
}
```

**Approach:**

- Traverse every name.
- Skip names whose length is less than 4.
- Convert the first and last characters to lowercase.
- Check whether the first character is a vowel.
- Check whether the last character is not a vowel.
- Increment the count if both conditions are satisfied.

**Complexity:**
- Time: O(n × m), where m is the average name length.
- Space: O(1) auxiliary space.

**Pattern:** String traversal / Character checking.

---

## 3. Frequency Weighted ASCII Sum

**File:** `FrequencyWeightedAsciiSum.java`

**Problem Statement:**

Given a string, calculate the frequency of every character and multiply its ASCII value by its frequency.

Return the sum of all these products.

**Formula:**

```text
Answer = Σ (Frequency of character × ASCII value)
```

**Example:**

Input:
```text
aab
```

Calculation:
```text
a = 97, frequency = 2
b = 98, frequency = 1

Answer = (97 × 2) + (98 × 1)
       = 292
```

Output:
```text
292
```

**Java Solution:**

```java
import java.util.*;

public class FrequencyWeightedAsciiSum {

    static int weightedSum(String str) {

        HashMap<Character, Integer> map = new HashMap<>();

        for (char ch : str.toCharArray()) {

            map.put(
                ch,
                map.getOrDefault(ch, 0) + 1
            );
        }

        int sum = 0;

        for (Map.Entry<Character, Integer> e : map.entrySet()) {

            sum += e.getValue() * (int) e.getKey();
        }

        return sum;
    }

    public static void main(String[] args) {

        System.out.println(weightedSum("aab"));
        System.out.println(weightedSum("programming"));
        System.out.println(weightedSum("Hello"));
    }
}
```

**Approach:**

- Use a HashMap to store character frequencies.
- Traverse the string and update the frequency of each character.
- Traverse the HashMap entries.
- Multiply each character's ASCII value by its frequency.
- Add the products to the final sum.

**Complexity:**
- Time: O(n) expected.
- Space: O(k), where k is the number of distinct characters.

**Pattern:** HashMap frequency counting.

---

## 4. Array Sum

**File:** `arraysum.java`

**Problem Statement:**

Given an integer array, calculate the sum of all its elements.

**Example:**

Input:
```text
[1, 2, 3, 4, 5]
```

Output:
```text
15
```

**Java Solution:**

```java
class arraysum {

    public static void main(String args[]) {

        int arr[] = {1, 2, 3, 4, 5};

        int sum = 0;

        for (int i = 0; i < arr.length; i++) {

            sum += arr[i];
        }

        System.out.println(sum);
    }
}
```

**Approach:**

- Initialize `sum = 0`.
- Traverse the array.
- Add every element to the sum.
- Print the final result.

**Complexity:**
- Time: O(n)
- Space: O(1)

**Pattern:** Basic array traversal.

---

## 5. Fibonacci Number

**File:** `fib.java`

**Problem Statement:**

Given an integer n, find the nth Fibonacci number using recursion.

The Fibonacci sequence is:

```text
0, 1, 1, 2, 3, 5, 8, 13, 21...
```

**Example:**

Input:
```text
6
```

Output:
```text
8
```

**Java Solution:**

```java
import java.util.*;

public class fib {

    static int fibonacci(int n) {

        if (n <= 1) {
            return n;
        }

        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter a number: ");

        int n = scanner.nextInt();

        System.out.println(
            "Fibonacci of " + n + " is: " + fibonacci(n)
        );
    }
}
```

**Approach:**

- Base case: If n is 0 or 1, return n.
- Otherwise, calculate the sum of the previous two Fibonacci numbers.
- Recursively call `fibonacci(n-1)` and `fibonacci(n-2)`.

**Complexity:**
- Time: O(2^n) upper-bound style estimate.
- Space: O(n) recursion stack.

**Pattern:** Recursion / Multiple recursive calls.

**Important:** This is the basic recursive approach. Dynamic Programming or iteration can optimize the repeated calculations.

---

## 6. Character Frequency

**File:** `frequency.java`

**Problem Statement:**

Given a string, find the frequency of every character.

**Example:**

Input:
```text
programming
```

Output (order may vary):
```text
p :1
r :2
o :1
g :2
a :1
m :2
i :1
n :1
```

**Java Solution:**

```java
import java.util.*;

class main {

    public static void main(String args[]) {

        String str = "programming";

        HashMap<Character, Integer> map =
            new HashMap<>();

        for (char ch : str.toCharArray()) {

            map.put(
                ch,
                map.getOrDefault(ch, 0) + 1
            );
        }

        for (Map.Entry<Character, Integer> entry :
             map.entrySet()) {

            System.out.println(
                entry.getKey() + " :" + entry.getValue()
            );
        }
    }
}
```

**Approach:**

- Convert the string into a character array.
- Use a HashMap with character as the key and frequency as the value.
- Use `getOrDefault()` to retrieve the existing count or 0.
- Increase the frequency for every character.
- Print all entries.

**Complexity:**
- Time: O(n) expected.
- Space: O(k), where k is the number of distinct characters.

**Pattern:** HashMap / Frequency counting.

---

## 7. Palindrome Number

**File:** `palindrome.java`

**Problem Statement:**

Given an integer, check whether it is a palindrome.

A palindrome number remains the same when its digits are reversed.

**Example:**

Input:
```text
121
```

Output:
```text
121 is a palindrome number.
```

**Java Solution:**

```java
class Palindrome {

    public static void main(String[] args) {

        int num = 121;

        int originalNum = num;

        int reversedNum = 0;

        while (num != 0) {

            int digit = num % 10;

            reversedNum = reversedNum * 10 + digit;

            num /= 10;
        }

        if (originalNum == reversedNum) {

            System.out.println(
                originalNum + " is a palindrome number."
            );

        } else {

            System.out.println(
                originalNum + " is not a palindrome number."
            );
        }
    }
}
```

**Approach:**

- Store the original number.
- Extract the last digit using `% 10`.
- Build the reversed number.
- Remove the last digit using `/ 10`.
- Compare the reversed number with the original number.

**Complexity:**
- Time: O(d), where d is the number of digits.
- Space: O(1)

**Pattern:** Digit manipulation / Number reversal.

---

## 8. Remove Duplicates from Array

**File:** `removeduplicates.java`

**Problem Statement:**

Given an integer array, remove duplicate elements and print only the unique elements.

**Example:**

Input:
```text
[4, 2, 4, 5, 2, 9]
```

Output:
```text
[2, 4, 5, 9]
```

**Java Solution:**

```java
import java.util.*;

class removeduplicates {

    public static void main(String args[]) {

        int arr[] = {4, 2, 4, 5, 2, 9};

        Set<Integer> set = new HashSet<>();

        for (int i = 0; i < arr.length; i++) {

            set.add(arr[i]);
        }

        System.out.println(set);
    }
}
```

**Approach:**

- Create a HashSet.
- Traverse the array.
- Add each array element to the set.
- HashSet automatically ignores duplicate values.
- Print the set.

**Important correction:**

The original repository code used:

```java
set.add(i);
```

This inserts array indices instead of array elements.

The correct statement is:

```java
set.add(arr[i]);
```

**Complexity:**
- Time: O(n) expected.
- Space: O(n)

**Pattern:** HashSet / Duplicate removal.

**Note:** HashSet does not guarantee insertion order. Use LinkedHashSet if insertion order needs to be maintained.

---

## 9. Reverse a Number

**File:** `reverseno.java`

**Problem Statement:**

Given an integer, reverse its digits and print the reversed number.

**Example:**

Input:
```text
1235
```

Output:
```text
5321
```

**Java Solution:**

```java
class reverseno {

    public static void main(String args[]) {

        int num = 1235;

        int reversed = 0;

        while (num != 0) {

            int digit = num % 10;

            reversed = reversed * 10 + digit;

            num /= 10;
        }

        System.out.println(reversed);
    }
}
```

**Approach:**

- Extract the last digit using `% 10`.
- Multiply the current reversed number by 10.
- Add the extracted digit.
- Remove the last digit using `/ 10`.
- Continue until the number becomes 0.

**Complexity:**
- Time: O(d), where d is the number of digits.
- Space: O(1)

**Pattern:** Mathematical operations / Digit extraction.

---

## 10. Second Largest Element

**File:** `seclargest.java`

**Problem Statement:**

Given an integer array, find the second-largest distinct element.

**Example:**

Input:
```text
[1, 2, 3, 4, 5]
```

Output:
```text
4
```

**Java Solution:**

```java
class seclargest {

    public static void main(String args[]) {

        int arr[] = {1, 2, 3, 4, 5};

        int largest = arr[0];

        int secondlargest = Integer.MIN_VALUE;

        for (int i = 0; i < arr.length; i++) {

            if (arr[i] > largest) {

                secondlargest = largest;

                largest = arr[i];

            } else if (
                arr[i] > secondlargest &&
                arr[i] != largest
            ) {

                secondlargest = arr[i];
            }
        }

        System.out.println(
            "Second largest element is: " + secondlargest
        );
    }
}
```

**Approach:**

- Maintain two variables: `largest` and `secondlargest`.
- If the current element is greater than the largest:
  - Update second largest with the previous largest.
  - Update largest with the current element.
- Otherwise, check whether the current element is greater than second largest and different from largest.
- Update second largest accordingly.

**Complexity:**
- Time: O(n)
- Space: O(1)

**Pattern:** Two-variable tracking / Single-pass array traversal.

**Important edge case:** The code assumes that the array contains at least two distinct values. A production-ready version should handle empty arrays and arrays without a second distinct maximum.

---

## 11. Square Root Using Binary Search

**File:** `squareroot.java`

**Problem Statement:**

Given a non-negative integer n, find its integer square root.

Return the floor value of the square root.

**Example 1:**

Input:
```text
49
```

Output:
```text
7
```

**Example 2:**

Input:
```text
27
```

Output:
```text
5
```

**Java Solution:**

```java
class squareroot {

    public static void main(String args[]) {

        int n = 49;

        int ans = 0;

        int start = 0;

        int end = n;

        while (start <= end) {

            int mid = (start + end) / 2;

            if (mid * mid == n) {

                ans = mid;

                break;
            }

            if (mid * mid < n) {

                ans = mid;

                start = mid + 1;

            } else {

                end = mid - 1;
            }
        }

        System.out.println(ans);
    }
}
```

**Approach:**

- Apply binary search in the range 0 to n.
- Calculate the middle element.
- If `mid * mid == n`, return mid.
- If `mid * mid < n`, store mid as a possible answer and search the right half.
- Otherwise, search the left half.
- The final answer is the floor square root.

**Complexity:**
- Time: O(log n)
- Space: O(1)

**Pattern:** Binary Search on Answer.

**Important:** For large integer inputs, use `long` for the multiplication `mid * mid` to avoid integer overflow.

---

## 12. String Pattern Matching

**File:** `stringmatching.java`

**Problem Statement:**

Given a text string and a pattern string, count the number of times the pattern occurs in the text.

Overlapping occurrences must also be counted.

**Example 1:**

Input:
```text
text = "aaaa"
pattern = "aa"
```

Output:
```text
3
```

Explanation:

```text
aaaa
^^
 ^^
  ^^
```

The pattern occurs at indices 0, 1, and 2.

**Example 2:**

Input:
```text
text = "ababcabc"
pattern = "abc"
```

Output:
```text
2
```

**Java Solution:**

```java
import java.util.*;

public class stringmatching {

    static int count(String text, String pattern) {

        int count = 0;

        for (
            int i = 0;
            i <= text.length() - pattern.length();
            i++
        ) {

            if (
                text.substring(
                    i,
                    i + pattern.length()
                ).equals(pattern)
            ) {

                count++;
            }
        }

        return count;
    }

    public static void main(String[] args) {

        System.out.println(count("aaaa", "aa"));

        System.out.println(count("ababcabc", "abc"));
    }
}
```

**Approach:**

- Traverse the text from index 0.
- Extract a substring having the same length as the pattern.
- Compare it with the given pattern.
- If both match, increment the count.
- Move one position forward so overlapping occurrences are also counted.

**Complexity:**
- Time: O(n × m) with substring comparison.
- Auxiliary space: O(m) for the temporary substring.

Where:
- n = length of text.
- m = length of pattern.

**Pattern:** String matching / Sliding comparison.

**Note:** The source file also contains a commented-out example of word-frequency matching. The active implementation is substring pattern matching.

---

## 13. Valid Password

**File:** `validpassword.java`

**Problem Statement:**

Given a password string, check whether it satisfies all the following conditions:

1. Password length must be at least 4.
2. It must contain at least one digit.
3. It must contain at least one uppercase letter.
4. It must not contain spaces or `/`.
5. Its first character must not be a digit.

Return 1 if the password is valid; otherwise, return 0.

**Example:**

| Password | Output |
|---|---:|
| `aA1_67` | 1 |
| `a987abC012` | 1 |
| `1aA_` | 0 |
| `ab12` | 0 |
| `aA1 ` | 0 |

**Java Solution:**

```java
public class validpassword {

    static int checkPassword(String str) {

        if (str.length() < 4) {
            return 0;
        }

        if (
            str.charAt(0) >= '0' &&
            str.charAt(0) <= '9'
        ) {
            return 0;
        }

        boolean hasDigit = false;

        boolean hasCapital = false;

        for (int i = 0; i < str.length(); i++) {

            char ch = str.charAt(i);

            if (ch == ' ' || ch == '/') {
                return 0;
            }

            if (ch >= '0' && ch <= '9') {
                hasDigit = true;
            }

            if (ch >= 'A' && ch <= 'Z') {
                hasCapital = true;
            }
        }

        if (hasDigit && hasCapital) {
            return 1;
        } else {
            return 0;
        }
    }

    public static void main(String[] args) {

        System.out.println(checkPassword("aA1_67"));

        System.out.println(checkPassword("a987abC012"));

        System.out.println(checkPassword("1aA_"));

        System.out.println(checkPassword("ab12"));

        System.out.println(checkPassword("aA1 "));
    }
}
```

**Approach:**

- First check the minimum length.
- Check whether the first character is a digit.
- Maintain two boolean variables:
  - `hasDigit`
  - `hasCapital`
- Traverse the password.
- Reject the password if it contains a space or slash.
- Update the boolean flags when a digit or uppercase character is found.
- Return 1 only when both flags are true.

**Complexity:**
- Time: O(n)
- Space: O(1)

**Pattern:** String validation / Character checking.

---

# Important Java Concepts Covered

| Concept | Questions |
|---|---|
| Array Traversal | 1, 4, 8, 10 |
| String Traversal | 2, 3, 6, 12, 13 |
| HashMap | 3, 6 |
| HashSet | 8 |
| Recursion | 5 |
| Number Manipulation | 7, 9 |
| Binary Search | 11 |
| Two-variable Tracking | 10 |
| Character Validation | 2, 13 |
| Substring Matching | 12 |

---

# Recommended Revision Order

For Cognizant preparation, revise the questions in this order:

1. Array Sum
2. Second Largest Element
3. Remove Duplicates from Array
4. Character Frequency
5. Frequency Weighted ASCII Sum
6. Count Names
7. Valid Password
8. Reverse a Number
9. Palindrome Number
10. Fibonacci Number
11. Square Root Using Binary Search
12. String Pattern Matching
13. Arctic Temperature Tracker

---

# How to Run Java Programs

Compile:
```bash
javac FileName.java
```

Run:
```bash
java ClassName
```

Example:
```bash
javac seclargest.java
java seclargest
```

**Note:** Java is case-sensitive. Use the correct class name while running a program.

---

# Repository Structure

```text
Cognizant-prep/
│
└── Cognizant-drive/
    │
    ├── ArcticTemperatureTracker.java
    ├── CountNames.java
    ├── FrequencyWeightedAsciiSum.java
    ├── arraysum.java
    ├── fib.java
    ├── frequency.java
    ├── palindrome.java
    ├── removeduplicates.java
    ├── reverseno.java
    ├── seclargest.java
    ├── squareroot.java
    ├── stringmatching.java
    ├── validpassword.java
    └── cognizant.md
```

---

# Preparation Note

These are personal practice solutions collected for Cognizant campus placement preparation. They are not claimed to be an official or exhaustive Cognizant previous-year question paper.

The purpose of this repository is to revise common coding patterns, improve Java problem-solving skills, and build confidence for technical assessments.

**Keep Practicing. Keep Improving.** 🚀