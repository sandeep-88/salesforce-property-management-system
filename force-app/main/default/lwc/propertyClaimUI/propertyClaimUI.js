import { NavigationMixin } from 'lightning/navigation';
import { LightningElement, track } from 'lwc';
import propertyDefaultImage from '@salesforce/resourceUrl/propertyDefaultImage';
import fetchOpenProperties from '@salesforce/apex/PropertyService.fetchOpenProperties';
import fetchPropertiesByRegionCity from '@salesforce/apex/PropertyService.fetchPropertiesByRegionCity';
import claimPropertiesFromUI from '@salesforce/apex/PropertyClaimController.claimPropertiesFromUI';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class PropertyClaimUI extends NavigationMixin(LightningElement)  {
    @track properties = [];

    city = '';
    state = '';
    selectedBudget = '';

    selectedAgentId = '';
    selectedClaimPropertyId = '';
    showClaimModal = false;

    currentPage = 1;
    pageSize = 5;

    selectedPropertyIds = [];

    propertyImage = propertyDefaultImage;

    claimMode = '';

    budgetOptions = [
        { label: 'All', value: '' },
        { label: 'Under ₹5 Lakh', value: '500000' },
        { label: 'Under ₹10 Lakh', value: '1000000' },
        { label: 'Under ₹50 Lakh', value: '5000000' },
        { label: 'Under ₹1 Crore', value: '10000000' }
    ];

    agentOptions = [
    { label: 'Jimmy Cook', value: '003Hq00001ABCXYZ' },
    { label: 'Peter Parker', value: '003Hq00001LMNDEF' },
    { label: 'Ravi Ambani', value: '003dL000025ati1QAA'}
  ];

    connectedCallback() {
        this.loadOpenProperties();
    }

    loadOpenProperties() {
        fetchOpenProperties()
            .then(result => {
                this.properties = result.map(property => {
    return {
        ...property,
        isSelected: this.selectedPropertyIds.includes(property.Id)
    };
});
                this.currentpage = 1;
            })
            .catch(error => {
                this.showToast('Error', this.getErrorMessage(error), 'error');
            });
    }

    handleCityChange(event) {
        this.city = event.target.value;
    }

    handleStateChange(event) {
        this.state = event.target.value;
    }

    handleBudgetChange(event) {
        this.selectedBudget = event.detail.value;
    }

    handleAgentChange(event) {
        this.selectedAgentId = event.detail.value;
    }

    handleSearch() {                                                
        fetchPropertiesByRegionCity({
            city: this.city,
            state: this.state
        })
            .then(result => {
                const filtered = this.applyBudgetFilter(result);

this.properties = filtered.map(property => {
    return {
        ...property,
        isSelected: this.selectedPropertyIds.includes(property.Id)
    };
});

this.currentPage = 1;
                this.currentpage = 1;
            })
            .catch(error => {
                this.showToast('Error', this.getErrorMessage(error), 'error');
            });
    }

    applyBudgetFilter(propertyList) {
        let filteredProperties = propertyList;

        if (this.selectedBudget) {
            filteredProperties = filteredProperties.filter(property =>
                property.Sales_Price__c <= parseInt(this.selectedBudget, 10)
            );
        }

        return filteredProperties;
    }

    handleSingleClaim(event) {
        this.selectedClaimPropertyId = event.target.dataset.id;
        this.selectedAgentId = '';
        this.showClaimModal = true;
    }

    handlePropertySelection(event) {
    const propertyId = event.target.dataset.id;
    const isChecked = event.target.checked;

    if (isChecked) {
        if (!this.selectedPropertyIds.includes(propertyId)) {
            this.selectedPropertyIds = [...this.selectedPropertyIds, propertyId];
        }
    } else {
        this.selectedPropertyIds = this.selectedPropertyIds.filter(id => id !== propertyId);
    }

    this.properties = this.properties.map(property => {
        return {
            ...property,
            isSelected: this.selectedPropertyIds.includes(property.Id)
        };
    });
}
    
    openBulkClaimModal(event) {
    if (this.selectedPropertyIds.length === 0) {
        this.showToast('Warning', 'Please select at least one property.', 'warning');
        return;
    }

    this.claimMode = event.target.dataset.mode;
    this.showClaimModal = true;
}

    closeClaimModal() {
        this.showClaimModal = false;
        this.selectedClaimPropertyId = '';
        this.selectedAgentId = '';
    }

    confirmClaim() {
    if (!this.selectedAgentId) {
        this.showToast('Warning', 'Please select an agent.', 'warning');
        return;
    }

    let propertyIdsToClaim = [];

    if (this.selectedClaimPropertyId) {
        propertyIdsToClaim = [this.selectedClaimPropertyId];
    } else {
        propertyIdsToClaim = this.selectedPropertyIds;
    }

    claimPropertiesFromUI({
        propertyIds: propertyIdsToClaim,
        agentId: this.selectedAgentId
    })
        .then(() => {
            this.showToast('Success', 'Properties claimed successfully!', 'success');
            this.closeClaimModal();
            this.selectedPropertyIds = [];
            this.loadOpenProperties();
            if (this.claimMode === 'redirect') {
    this[NavigationMixin.Navigate]({
        type: 'standard__navItemPage',
        attributes: {
            apiName: 'Claim_Success'
        }
    });
}
        })
        .catch(error => {
            this.showToast('Error', this.getErrorMessage(error), 'error');
        });
}

    get openPropertyCount() {
        return this.properties ? this.properties.length : 0;
    }

    get totalListingValue() {
        if (!this.properties || this.properties.length === 0) {
            return 0;
        }

        const total = this.properties.reduce((sum, property) => {
            return sum + (property.Sales_Price__c || 0);
        }, 0);

        return total.toLocaleString('en-IN');
    }

    get averagePrice() {
        if (!this.properties || this.properties.length === 0) {
            return 0;
        }

        const total = this.properties.reduce((sum, property) => {
            return sum + (property.Sales_Price__c || 0);
        }, 0);

        const avg = total / this.properties.length;
        return Math.round(avg).toLocaleString('en-IN');
    }

    get selectedCount() {
    return this.selectedPropertyIds.length;
}

    get totalPages() {
    return Math.ceil(this.properties.length / this.pageSize) || 1;
}

get paginatedProperties() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.properties.slice(start, end);
}

get isFirstPage() {
    return this.currentPage === 1;
}

get isLastPage() {
    return this.currentPage === this.totalPages;
}

goFirst() {
    this.currentPage = 1;
}

goPrevious() {
    if (this.currentPage > 1) {
        this.currentPage--;
    }
}

goNext() {
    if (this.currentPage < this.totalPages) {
        this.currentPage++;
    }
}

goLast() {
    this.currentPage = this.totalPages;
}

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }

    getErrorMessage(error) {
        if (error && error.body && error.body.message) {
            return error.body.message;
        }

        return 'Something went wrong.';
    }
}
