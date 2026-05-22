# Salesforce Property Management & Commission Approval System

A full-stack Salesforce application built using Lightning Web Components (LWC), Apex, SOQL, and Salesforce Lightning Experience to manage property claiming, agent workflows, commission approvals, and sales operations.



# Project Overview

This project simulates a real-world real estate sales workflow inside Salesforce.

Sales agents can:
- Search and filter available properties
- Claim single or multiple properties
- Assign agents to properties
- Track claimed properties
- Use pagination across large datasets

Sales managers can:
- Review properties pending approval
- Modify commission percentages
- Approve commissions
- Automatically calculate commission amounts

The system includes:
- Custom Lightning dashboards
- Multi-step approval workflows
- Apex business logic
- Transaction-safe updates
- Professional UI/UX enhancements
- Apex test coverage



# Tech Stack

## Salesforce
- Apex
- SOQL
- Lightning Web Components (LWC)
- Salesforce Lightning App Builder
- Custom Objects & Fields

## Frontend
- HTML
- CSS
- SLDS (Salesforce Lightning Design System)
- JavaScript

## Backend
- Apex Controllers
- Business Logic Services
- Transaction Handling



# Features

## Agent Dashboard
- Property search by city/state
- Budget filters
- Property cards UI
- Property image support via Static Resources
- Pagination support
- Multi-select property claiming
- Claim & Continue workflow
- Success navigation screen
- Toast notifications
- Loading spinners

## Commission Approval Dashboard
- Pending approval property queue
- Editable commission percentages
- Dynamic commission calculation
- Approval workflow
- Status updates
- Auto-refresh dashboard



# Business Workflow

## Property Claim Flow
1. Agent searches open properties
2. Agent selects properties
3. Properties assigned to selected agent
4. Status changes:
   - Open → Working

## Commission Approval Flow
1. Manager reviews Pending Approval properties
2. Manager edits commission %
3. System calculates commission amount
4. Status changes:
   - Pending Approval → Approved



# Apex Test Coverage

Includes dedicated Apex test classes for:
- Property claiming
- Bulk property updates
- Commission approval logic
- Commission calculations

Test methods validate:
- Status updates
- Agent assignment
- Commission calculations
- Business workflow correctness



# Screenshots

## Agent Dashboard
![Agent Dashboard](screenshots/agent-dashboard.png)

## Property Claim Flow
![Claim Flow](screenshots/claim-flow.png)

## Success Navigation Page
![Success Page](screenshots/success-page.png)

## Commission Approval Dashboard
![Commission Approval](screenshots/commission-approval.png)



# Project Structure


force-app/
 ├── main/default/
 │    ├── classes/
 │    ├── lwc/
 │    ├── flexipages/
 │    ├── objects/
 │    └── staticresources/