This is a learning project created with the help of AI tools in Visual Studio Code. Some bugs are intentionally left in the source code so I can practice debugging and fixing issues.

### Learning Journal

Today I worked on a React quiz application. While testing the app, I discovered a bug where the score did not increase even when the correct answer was selected.

After investigating the code, I found that the program was checking currentQuestion.answer, but the quiz data actually used the property correctAnswer. Because of this mismatch, the app could not correctly detect the right answer.

I fixed the bug by changing the comparison to currentQuestion.correctAnswer. After the fix, the application correctly updates the score when the user selects the correct option.

Today I learned the importance of carefully checking object properties and debugging logic errors in React applications.