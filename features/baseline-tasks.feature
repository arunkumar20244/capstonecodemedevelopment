@KAN-216 @KAN-219
Feature: Task Management with Priority and Due Date Filtering
  As a team member
  I want to create, prioritize, filter by due date, complete, and delete tasks
  So that I can track daily work items effectively

  Scenario: Create, complete, and remove a task
    Given I open the Task Manager application
    When I enter title "Baseline Smoke Task" and Jira key "KAN-216"
    And I click the Add Task button
    Then "Baseline Smoke Task" should appear in the task list
    When I mark "Baseline Smoke Task" as completed
    Then "Baseline Smoke Task" should be marked done
    When I delete "Baseline Smoke Task"
    Then "Baseline Smoke Task" should be removed from the task list
