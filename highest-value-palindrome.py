def highest_value_palindrome(s, k):
    """
    Find the highest value palindrome by making at most k changes to the string.

    Args:
        s: Input string of digits
        k: Maximum number of changes allowed

    Returns:
        The highest value palindrome or "-1" if impossible
    """
    s = list(s)
    n = len(s)

    # Base case 1: k == 1 and palindrome already
    if is_palindrome(s) and k == 1:
        # Try to change middle to 9
        if n % 2 == 1:
            mid = n // 2
            if s[mid] != '9':
                s[mid] = '9'
                return ''.join(s)
        return '-1'

    # Base case 2: even length and palindrome with k == 1
    if n % 2 == 0 and is_palindrome(s) and k == 1:
        return '-1'

    # Base case 3: palindrome and k is odd
    if is_palindrome(s) and k % 2 == 1:
        return '-1'

    # Step 4: Make s a palindrome by storing swap indices
    swap_map = {}
    changes = 0

    # Iterate from start to middle
    for i in range(n // 2):
        mirror = n - 1 - i
        if s[i] != s[mirror]:
            # Set both to max value
            max_digit = max(s[i], s[mirror])
            s[i] = s[mirror] = max_digit
            swap_map[i] = max_digit
            changes += 1
            k -= 1

            if k == 0:
                return ''.join(s)

    # Step 5: Use remaining k to maximize by setting pairs to '9'
    if k > 0:
        # If odd length, handle middle
        if n % 2 == 1:
            mid = n // 2
            if k > 0 and s[mid] != '9':
                s[mid] = '9'
                k -= 1

        # Set pairs to 9 from both ends
        left, right = 0, n - 1
        while left < right and k > 0:
            if s[left] != '9':
                s[left] = s[right] = '9'
                k -= 2
            left += 1
            right -= 1

    return ''.join(s)


def is_palindrome(s):
    """Check if string/list is a palindrome."""
    n = len(s)
    for i in range(n // 2):
        if s[i] != s[n - 1 - i]:
            return False
    return True


# Example usage
if __name__ == "__main__":
    # Test cases
    print(highest_value_palindrome("3242", 3))  # Expected: 9449
    print(highest_value_palindrome("12321", 1))  # Expected: 12921
    print(highest_value_palindrome("0011", 1))  # Expected: 1001
