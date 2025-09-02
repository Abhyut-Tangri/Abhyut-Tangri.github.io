---
layout: page
title: Kyburz Directory
---
## Community Directory & Resources

This directory provides a list of essential contacts and services for the Kyburz community. Click on a phone number to call directly from your mobile device.

<div class="search-container">
  <label for="search-directory">Search Directory:</label>
  <input type="search" id="search-directory" class="search-input" aria-controls="directory-list" placeholder="e.g., plumber, school">
</div>

<div class="directory-cards" id="directory-list">
  {% assign sorted_directory = site.data.directory | sort: 'category' %}
  {% assign current_category = "" %}
  {% for item in sorted_directory %}
    {% if item.category != current_category %}
      {% assign current_category = item.category %}
      <h3 class="category-heading">{{ current_category }}</h3>
    {% endif %}
    <div class="card directory-card filterable-item" data-search-term="{{ item.name | downcase }} {{ item.category | downcase }} {{ item.notes | downcase }}" id="item-{{ item.id }}">
      <h4>{{ item.name }}</h4>
      <p class="category-label">{{ item.category }}</p>
      <a href="{{ item.phone }}" class="button primary-button large-tap-target">{{ item.phone | remove: "tel:" }}</a>
      {% if item.notes %}<p class="notes">{{ item.notes }}</p>{% endif %}
    </div>
  {% endfor %}
</div>

<a href="#" class="button print-button">Printable View</a>

<style>
  .directory-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
</style>