import { LightningElement } from 'lwc';

export default class ClaimSuccessPage extends LightningElement {

    goToDashboard() {
        window.history.back();
    }

}