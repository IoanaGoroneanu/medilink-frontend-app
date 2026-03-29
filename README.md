# MediLink Frontend App

MediLink is a multi-tenant healthcare platform designed to help small medical clinics manage patients, doctors, and appointments through a web interface.

This repository contains the React frontend application, which provides the user interface for both patients and clinic administrators.

# Overview

The MediLink frontend is a single-page application built with React. It communicates with a Rust-based backend API and allows users to:

- Register and authenticate (patients & clinic admins)
- Access clinic-specific portals
- View doctors and their details
- Book and manage appointments

The application is stateless and relies entirely on the backend API for data.

# Key features

* For Patients
- Register within a specific clinic
- Login securely using JWT authentication
- View available doctors
- Book appointments
- Cancel upcoming appointments

* For Clinic Administrators
- Register a clinic
- Manage doctors
- Oversee appointments


# Available routes
- /clinic/register - clinic admin register
- /clinic/login - clinic admin login
- /clinics/:slug/register - patient register at a clinic, based on clinic slug
- /clinics/:slug/login - patient login at a clinic, based on clinic slug
- /clinics/:slug/dashboard - patient dashboard (view appointments, cancel appointments)
- /clinics/:slug/book - book an appointment