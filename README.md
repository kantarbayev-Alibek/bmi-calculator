# BMI Calculator

**Alibek Kantarbayev · SE-2513**  
Web Technologies 2 · Assignment 1

Build a small Express app that accepts a weight and a height from an HTML form and returns the BMI and its category.

## 1. Set up the Node.js project

I initialized the project with `npm init -y`. Run `npm install` in the project folder to install Express.

![Express installed](screenshots/express-installed.png)

## 2. Start the Express server

Run `npm start` and open [localhost:3000](http://localhost:3000).

<!-- Add screenshot of the running server in the terminal here. -->

## 3. Parse the form submission

The URL-encoded middleware makes the two form fields available in `req.body`. The `GET /` route serves the form and `POST /calculate-bmi` processes it.

<![Validation error](screenshots/bmi-validation.png)>

## 4. Validate the measurements

The form checks that the fields are filled and the values are positive. The server also requires each field to contain a finite number greater than zero. An invalid request returns HTTP 400 with an error message.

<!-- Add screenshot of the validation message here. -->

## 5. Calculate and display the result

BMI equals weight in kilograms divided by height in meters squared. A weight of 70 kg and a height of 1.75 m give a displayed BMI of 22.86 and the category Normal weight.

The assignment leaves gaps from 24.9 up to 25 and from 29.9 up to 30. This app uses continuous cutoffs of 18.5, 25 and 30. It assigns the category before rounding the displayed number.

<![BMI result](screenshots/bmi-result.png)>

## 6. Style the page for mobile

The form displays the fields side by side on wider screens and stacks them on narrow screens. The result uses blue, green, yellow or red depending on the category.

<!-- Add screenshot of the form in a narrow browser window here. -->

## Summary

I built the form and connected it to an Express route. I added input checks, calculated the BMI on the server and displayed the category on the result page.

