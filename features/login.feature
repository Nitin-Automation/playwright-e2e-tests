Feature: Validate the appointment functionality

    Scenario: login the aura application and make appointment
        Given User is login with valid cedentials
        When Click on the make appointment button
        And Select the facility from the dropdown
        And Select the healthcare program
        And Select the date from the calendar
        And Click on the book appointment button
        Then User should be able to see the appointment confirmation message
        And User should be able to see the appointment details in the confirmation page
        And User should be able to see the appointment details in the history page

