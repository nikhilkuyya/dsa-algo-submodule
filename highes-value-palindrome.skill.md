# Highesh Value Palindrome

let set the basecase variables
s = input
k = permutation allowed.
xmin = minimum permutation
xmax = maximum permutation for all 9's


1. k == 1, it is old and palindrome already then change the middle index value to 9 if not 9 already. if already 9 then return -1 
2. if s is even and palindrome for k === 1 return -1
3. if s is palindrome and k is odd then return -1
4. if s is not palindrome, before iteration store the indexes which are needed swapp into map with index and value
    - iterate 0 -> Math.floor(s.length/2)
    - for each iteration check if index value is palindrome or not.
    - if palindrome continue the iteration if not set the max value of the index and mirror index value
    to each of the index.

5. if k > xmin: iterate from 0 -> Math.floor(x.length/2)
    - what ever buffer capacity is there we will swap the 9 is such a way if index and mirror index are replace with 9's for the value given value are not already 9's reduce the buffer by 2 if it is not in the swapp need map else reduce by 1.
    - iterate should continue until the buffer is reduce to 0 or less than zero.