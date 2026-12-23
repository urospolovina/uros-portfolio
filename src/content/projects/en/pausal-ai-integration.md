---
title: AI Integration for Pausal
seoTitle: 'AI Integration with MCP: Pausal Case Study'
seoDescription: How Uros Polovina approaches connecting AI assistants to a business application with the Model Context Protocol, tool calling and controlled access.
summary: Connecting AI assistants to a business application through the Model Context Protocol, with access under control.
category: Applied AI, MCP, AI Integration Architecture
role: Technical Project Manager & Engineering Team Lead
technologies:
  - Model Context Protocol (MCP)
  - LLM tool calling
  - Authentication
  - Access control
  - Integration testing
related: [pausal, bedem]
---

## Overview

This case study covers AI integration work connected with Pausal, a FinTech SaaS product: how an AI assistant can use a business application through the Model Context Protocol (MCP) and tool calling, and what has to be in place for that to be safe.

It describes general architectural concepts only. It leaves out implementation details and makes no statement about product availability.

## Business context

People increasingly ask an AI assistant first and open an application second. For a business product this creates a new kind of interface, in which the user states a goal in plain language and the assistant decides which operations to request.

## Problem

A language model can misread a request, and business data has consequences. The integration has to be useful enough to save time while making sure that the assistant can never do more than the person using it is allowed to do.

## My role

I worked on this as Technical Project Manager and Engineering Team Lead, covering technical planning, the integration approach, security requirements and preparation for production use.

## Responsibilities

- Translating the business idea into a technical scope
- Working on the integration architecture and its boundaries
- Defining expectations for authentication and access control
- Planning testing and production readiness

## Technical approach

**A standard protocol.** MCP gives assistants a common way to discover and call the operations an application chooses to offer. The application stays in charge of what is on that list.

**Tools with narrow purposes.** An operation with a clear name, strict inputs and a predictable result is easier for a model to use correctly, and easier for people to review.

**The user's own permissions.** The assistant acts on behalf of a signed-in person. Authentication establishes who that is, and the application checks permissions on every request, whatever the model asked for.

**Care with changes.** Reading information and changing it carry different risks, so they call for different levels of confirmation.

**Testing beyond the expected path.** Alongside normal functional tests, an AI integration needs tests for ambiguous requests, invalid inputs and attempts to go outside the permitted scope.

## Outcomes

- Practical experience with MCP and LLM tool calling in the context of a real business application
- An approach to AI integration in which access control and testing are part of the design from the start

## What I took from it

- The model is one component. Most of the engineering effort goes into the boundaries around it.
- Permissions belong in the application, because instructions to a model are not a security control.
- Good tool design resembles good API design: small, explicit and hard to misuse.
