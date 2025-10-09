# Copilot Instructions for Ruby on Rails Application

## Project Overview

This is a modern Rails 8.0.3 application using the "Omakase" stack - Rails' curated set of default technologies. The app follows Rails conventions with some specific architectural patterns for deployment and asset management.

## Architecture & Key Technologies

### Core Stack

- **Rails 8.0.3** with the new Solid stack (Solid Cache, Solid Queue, Solid Cable)
- **SQLite3** for all environments (development, test, production)
- **Propshaft** for asset pipeline (not Sprockets)
- **Import Maps** for JavaScript management (no Node.js/npm)
- **Hotwire** (Turbo + Stimulus) for SPA-like interactions
- **Kamal** for deployment orchestration

### Database Architecture

- **Multi-database setup** in production with separate databases for:
  - Primary application data (`storage/production.sqlite3`)
  - Cache (`solid_cache` database)
  - Job queue (`solid_queue` database)
  - Action Cable (`solid_cable` database)
- All databases use SQLite3, even in production

### Asset & JavaScript Pipeline

- **No Node.js/npm** - uses Import Maps exclusively
- JavaScript files in `app/javascript/` are pinned in `config/importmap.rb`
- Stimulus controllers auto-loaded from `app/javascript/controllers/`
- Propshaft handles CSS/image assets in `app/assets/`

## Development Workflows

### Essential Commands

```bash
# Start development server
./bin/dev                    # Preferred way (uses bin/dev script)
./bin/rails server          # Alternative

# Code quality & security
./bin/rubocop               # Ruby style checking (Omakase rules)
./bin/brakeman              # Security vulnerability scanning

# Asset management
./bin/importmap pin <package>  # Add JavaScript packages
./bin/importmap audit         # Check for vulnerabilities

# Background jobs
./bin/jobs                   # Start job worker (Solid Queue)

# Testing
./bin/rails test            # Run all tests
./bin/rails test:system     # Run system tests (Capybara + Selenium)
```

### Testing Patterns

- Uses **Minitest** (not RSpec) with parallel execution enabled
- System tests use **Capybara + Selenium WebDriver**
- Test database automatically reset between runs
- Fixtures loaded for all tests in `test/fixtures/`

## Deployment & Infrastructure

### Kamal Deployment

- Configured for **Docker-based deployment** using Kamal
- SSL auto-certification via Let's Encrypt
- Production runs as containerized application
- Configuration in `config/deploy.yml` (needs customization)

### Docker Setup

- **Multi-stage Dockerfile** optimized for production
- Uses Ruby 3.4.2 slim base image
- Thruster proxy for asset serving and caching
- SQLite databases stored in persistent Docker volumes

### Environment-Specific Patterns

- **Development**: Async adapters, file-based storage
- **Production**: Solid adapters, database-backed everything
- **Job processing**: Configurable concurrency via `JOB_CONCURRENCY` env var

## Code Organization Patterns

### Controllers

- Minimal setup currently - only `ApplicationController` exists
- Health check endpoint at `/up` for load balancer monitoring
- PWA manifest/service-worker routes commented out but available

### Models

- Standard ActiveRecord pattern with `ApplicationRecord` base class
- No existing models - follow Rails conventions when adding

### JavaScript Architecture

- **Stimulus controllers** for progressive enhancement
- Import maps handle all dependencies without build step
- Turbo for SPA-like navigation without full page reloads

## Project-Specific Conventions

### Naming & Structure

- Module name: `RubyApp1` (in `config/application.rb`)
- Follows Rails 8.0 autoloading with `config.autoload_lib(ignore: %w[assets tasks])`
- Custom Rake tasks go in `lib/tasks/` (auto-loaded)

### Security & Code Quality

- **Rubocop Rails Omakase** enforces Rails team's preferred Ruby style
- **Brakeman** for security scanning in CI/development
- Uses Rails 8.0 defaults for security configurations

## Integration Points

### Background Processing

- **Solid Queue** replaces Redis-based job systems
- Job classes inherit from `ApplicationJob`
- Workers configured via `config/queue.yml`

### Real-time Features

- **Solid Cable** for WebSocket connections (database-backed)
- Configuration in `config/cable.yml`
- No Redis dependency for Action Cable

### Caching Strategy

- **Solid Cache** uses database instead of Redis/Memcached
- Configured in `config/cache.yml`
- All cache operations use SQLite backend

When working on this codebase, prioritize Rails conventions and the Omakase philosophy of using Rails' chosen defaults. The app is designed to be simple to deploy and operate without external dependencies like Redis or Node.js.
