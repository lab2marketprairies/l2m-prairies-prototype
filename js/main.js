// Main JavaScript for Lab2Market Prairies Validate Prototype

// Mobile Menu Toggle
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('mobile-active');
        });
    }
}

// Accordion Functionality
function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');

            // Close all accordion items
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Modal Functionality
function initModals() {
    // Open modal
    document.querySelectorAll('[data-modal-target]').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
            }
        });
    });

    // Close modal
    document.querySelectorAll('.modal-close, [data-modal-close]').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            const modal = closeBtn.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
}

// Edit Mode Toggle
function initEditMode() {
    const toggleBtn = document.getElementById('edit-mode-toggle');

    if (toggleBtn) {
        toggleBtn.addEventListener('change', (e) => {
            if (e.target.checked) {
                document.body.classList.add('edit-mode');
            } else {
                document.body.classList.remove('edit-mode');
            }
        });
    }

    // Editable elements click handler
    document.querySelectorAll('.editable').forEach(element => {
        element.addEventListener('click', (e) => {
            if (document.body.classList.contains('edit-mode')) {
                e.preventDefault();
                openEditDialog(element);
            }
        });
    });
}

// Open Edit Dialog
function openEditDialog(element) {
    const type = element.getAttribute('data-edit-type');
    const content = element.getAttribute('data-edit-content') || element.textContent;

    // Create or show edit modal
    let modal = document.getElementById('edit-modal');
    if (!modal) {
        modal = createEditModal();
        document.body.appendChild(modal);
    }

    // Populate modal with current content
    const titleEl = modal.querySelector('.modal-title');
    const contentEl = modal.querySelector('#edit-content');

    titleEl.textContent = `Edit ${type || 'Content'}`;
    contentEl.value = content.trim();

    // Store reference to element being edited
    modal.setAttribute('data-editing-element', element.id || '');

    modal.classList.add('active');
}

// Create Edit Modal
function createEditModal() {
    const modal = document.createElement('div');
    modal.id = 'edit-modal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">Edit Content</h3>
        <button class="modal-close">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label" for="edit-content">Content</label>
          <textarea class="form-textarea" id="edit-content" rows="5"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-priority">Priority</label>
          <select class="form-select" id="edit-priority">
            <option value="low">Low</option>
            <option value="medium" selected>Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-modal-close>Cancel</button>
        <button class="btn btn-primary" id="save-edit">Save Changes</button>
      </div>
    </div>
  `;

    // Add save functionality
    modal.querySelector('#save-edit').addEventListener('click', () => {
        const newContent = modal.querySelector('#edit-content').value;
        const elementId = modal.getAttribute('data-editing-element');
        const element = document.getElementById(elementId);

        if (element) {
            element.textContent = newContent;
            showNotification('Changes saved successfully!', 'success');
        }

        modal.classList.remove('active');
    });

    // Add close functionality
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.querySelector('[data-modal-close]').addEventListener('click', () => {
        modal.classList.remove('active');
    });

    return modal;
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type}`;
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '3000';
    notification.style.minWidth = '300px';
    notification.style.animation = 'slideIn 0.3s ease';

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS for notification animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Active Navigation Link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Calendar/Schedule Interactions
function initCalendar() {
    const calendarDays = document.querySelectorAll('.calendar-day');

    calendarDays.forEach(day => {
        day.addEventListener('click', () => {
            const eventDetails = day.getAttribute('data-event');
            if (eventDetails) {
                showEventDetails(eventDetails);
            }
        });
    });
}

// Show Event Details
function showEventDetails(eventData) {
    // Parse event data and show in modal
    const modal = document.getElementById('event-modal');
    if (modal) {
        // Populate modal with event details
        modal.classList.add('active');
    }
}

// Initialize all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initAccordions();
    initModals();
    initEditMode();
    setActiveNavLink();
    initCalendar();

    console.log('Lab2Market Prairies Validate Prototype Initialized');
});

// Export functions for use in other scripts
window.L2MPrototype = {
    showNotification,
    openEditDialog,
    showEventDetails
};
