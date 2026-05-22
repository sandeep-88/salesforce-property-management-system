@IsTest
private class PropertyClaimControllerTest {

    @TestSetup
    static void setupData() {

        Contact agent = new Contact(
            LastName = 'Test Agent',
            Default_Commission_Split__c = 10
        );
        insert agent;

        List<Property_c__c> properties = new List<Property_c__c>();

        for (Integer i = 0; i < 3; i++) {
            properties.add(new Property_c__c(
                Name = 'Test Property ' + i,
                Status__c = 'Open',
                Sales_Price__c = 100000,
                Property_City__c = 'Nagpur',
                Property_State__c = 'Maharashtra'
            ));
        }

        insert properties;
    }

    @IsTest
    static void testClaimPropertiesFromUI() {

        Contact agent = [
            SELECT Id
            FROM Contact
            LIMIT 1
        ];

        List<Property_c__c> props = [
            SELECT Id
            FROM Property_c__c
            WHERE Status__c = 'Open'
        ];

        List<Id> propertyIds = new List<Id>();

        for (Property_c__c prop : props) {
            propertyIds.add(prop.Id);
        }

        Test.startTest();

        PropertyClaimController.claimPropertiesFromUI(
            propertyIds,
            agent.Id
        );

        Test.stopTest();

        List<Property_c__c> updatedProps = [
            SELECT Status__c,
                   Agent__c,
                   Agent_Commission_Percentage__c
            FROM Property_c__c
            WHERE Id IN :propertyIds
        ];

        for (Property_c__c prop : updatedProps) {
            System.assertEquals('Working', prop.Status__c);
            System.assertEquals(agent.Id, prop.Agent__c);
            System.assertEquals(10, prop.Agent_Commission_Percentage__c);
        }
    }

    @IsTest
    static void testApproveCommission() {

        Contact agent = [
            SELECT Id
            FROM Contact
            LIMIT 1
        ];

        Property_c__c prop = new Property_c__c(
            Name = 'Approval Property',
            Status__c = 'Pending Approval',
            Sales_Price__c = 200000,
            Agent__c = agent.Id,
            Agent_Commission_Percentage__c = 5,
            Property_City__c = 'Mumbai',
            Property_State__c = 'Maharashtra'
        );

        insert prop;

        Test.startTest();

        PropertyClaimController.approveCommission(
            prop.Id,
            8
        );

        Test.stopTest();

        Property_c__c updatedProp = [
            SELECT Status__c,
                   Agent_Commission_Percentage__c,
                   Agent_Commission_Amount__c
            FROM Property_c__c
            WHERE Id = :prop.Id
        ];

        System.assertEquals('Approved', updatedProp.Status__c);
        System.assertEquals(8, updatedProp.Agent_Commission_Percentage__c);
        System.assertEquals(16000, updatedProp.Agent_Commission_Amount__c);
    }
}