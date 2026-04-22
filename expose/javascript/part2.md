1. 3
2. 150
3. 150
4. [50,100,150]
5. ReferenceError: i is not defined, because i is a let var that declared inside the for loop, and it can not be access outside the for loop that in the function 
6. ReferenceError: discountedPrice is not defined, because discountedPrice is a let var that declared inside the for loop, and it can not be access outside the for loop that in the function 
7. 150
8. [50, 100, 150]
9. eferenceError: i is not defined, because i is a let var that declared inside the for loop, and it can not be access outside the for loop that in the function 
10. 3
11. [50, 100, 150]
12. Given the above Object, write the notation for:
    1.  student.name
    2.  student['Grade Year']
    3.  student.greeting()
    4.  student['Favorite Teacher'].name
    5.  student.courseLoad[0]
13. Arithmetic:
    1. 3' + 2: '32', since integers map to their exact string representation
    2. '3' - 2: 1, since - does not exist for string, it treat both as int, transform '3' to int
    3. 3 + null: 3, null map to 0 when it comes to int
    4. '3' + null: '3null', + act as concatenation, null become 'null', and joined with '3'
    5. true + 3: 4, since true maps to 1
    6. false + null: 0, Both values are map to numbers for the addition: false becomes 0 and null becomes 0.
    7. '3' + undefined: '3undefined', + act as concatenation, undefined become 'undefined', and joined with '3'
    8. '3' - undefined: NaN, - forces numeric coercion, '3' map to 3, while undefined map to NaN.
 14. Comparison
     1.  '2' > 1: true, the '2' map to int 2 first, then compare 2 > 1
     2.  '2' < '12': false, when comapring 2 strings, it start from comparing the first character and '2' > '1', so it returns false
     3.  2 == '2': true, converts the string '2' into the number 2 before comparing. Since the values match, it returns true.
     4.  2 === '2': false, === hecks both value and type without coercion. Since one is a Number and the other is a String, the comparison fails.
     5.  true == 2: false, the == converts true to 1, the comparison then becomes 1 == 2, which is false.
     6.  true === Boolean(2): true, Boolean(int) any non-zero is true which true === true. 
 15. '==' only compare the value(trigger type coercion),without data types, which mean a string '2' and integer 2 is the same, and === checks both value and data types, only the same data types can be compared.
 16. in part2-question16.js
 17. [2,4,6]
     1.  The function modifyArray is called with the array [1, 2, 3] and the function doSomething as the callback
     2.  In the for loop in the modifyArray, it calls doSomething, which will multiply the input by 2, then push it into the newArr
     3.  which in result, it will *2 for every element in the parameter array.
 18. in part2-question18.js
 19. output:
     1.  1
     2.  4
     3.  3
     4.  2