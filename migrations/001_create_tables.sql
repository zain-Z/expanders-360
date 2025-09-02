-- MySQL migration: create tables
CREATE TABLE IF NOT EXISTS clients (
  id varchar(36) PRIMARY KEY,
  company_name varchar(255),
  contact_email varchar(255)
);

CREATE TABLE IF NOT EXISTS projects (
  id varchar(36) PRIMARY KEY,
  client_id varchar(36),
  country varchar(100),
  services_needed TEXT,
  budget decimal(12,2),
  status varchar(50)
);

CREATE TABLE IF NOT EXISTS vendors (
  id varchar(36) PRIMARY KEY,
  name varchar(255),
  countries_supported TEXT,
  services_offered TEXT,
  rating decimal(3,2),
  response_sla_hours int
);

CREATE TABLE IF NOT EXISTS matches (
  id varchar(36) PRIMARY KEY,
  project_id varchar(36),
  vendor_id varchar(36),
  score decimal(6,2),
  created_at datetime DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_project_vendor (project_id, vendor_id)
);
