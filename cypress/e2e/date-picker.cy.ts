describe('date-picker tests', () => {
  beforeEach(() => {
    cy.visit('');
  });

  it('should show initial state', () => {
    cy.get('#date-picker8')
      .should('have.value', '01/24/2018')
      .should('have.attr', 'readonly');
    cy.get('#date8').should('have.text', JSON.stringify(new Date(2018, 0, 24)));
    cy.get('date-picker ngb-datepicker').should('not.exist');
  });

  it('should click input and open', () => {
    cy.get('#date-picker8').click();
    cy.get('date-picker ngb-datepicker').should('have.class', 'show');
    cy.get('#date-picker8').click();
    cy.get('date-picker ngb-datepicker').should('not.exist');
  });

  it('should click icon and open', () => {
    cy.get('#date-picker > date-picker > .input-group > .btn').click();
    cy.get('date-picker ngb-datepicker').should('have.class', 'show');
    cy.get('#date-picker > date-picker > .input-group > .btn').click();
    cy.get('date-picker ngb-datepicker').should('not.exist');
  });

  it('should click outside and close', () => {
    cy.get('#date-picker8').click();
    cy.get('date-picker ngb-datepicker').should('have.class', 'show');
    cy.get('#date8').click({ force: true });
    cy.get('date-picker ngb-datepicker').should('not.exist');
  });

  it('should change date when click on Jan 18', () => {
    cy.get('#date-picker8').click();
    cy.get('date-picker ngb-datepicker').should('have.class', 'show');
    cy.get('date-picker .custom-day').then((days) => {
      // should show correct number of days
      expect(days.length).to.be.equal(42);

      // should have correct styles
      expect(days[0])
        .to.contain('31')
        .to.have.class('outside')
        .to.have.class('weekend')
        .to.have.class('custom-day');
      expect(days[1]).to.contain('1').to.have.class('custom-day');
      expect(days[6])
        .to.contain('6')
        .to.have.class('weekend')
        .to.have.class('custom-day');
      expect(days[31].innerText).to.be.equal('31');
      expect(days[31]).to.have.class('custom-day');
      expect(days[32])
        .to.contain('1')
        .to.have.class('outside')
        .to.have.class('custom-day');
      expect(days[41])
        .to.contain('10')
        .to.have.class('outside')
        .to.have.class('weekend')
        .to.have.class('custom-day');
    });

    // pick another day
    cy.get('[aria-label="Thursday, January 18, 2018"] > .custom-day').click();
    cy.get('#date-picker8')
      .should('have.value', '01/18/2018')
      .should('have.attr', 'readonly');
    cy.get('#date8').should(
      'have.text',
      JSON.stringify(new Date(2018, 0, 18, 12))
    );

    // should close calendar after picking a date
    cy.get('date-picker ngb-datepicker').should('not.exist');
  });

  it('should clear date when click on Clear button', () => {
    cy.get('#date-picker10').click();
    cy.get('date-picker ngb-datepicker').should('have.class', 'show');
    cy.get('date-picker ngb-datepicker .btn-primary').should(
      'contain.text',
      'Today'
    );
    cy.get('date-picker ngb-datepicker .btn-secondary').should(
      'contain.text',
      'Clear'
    );

    // click Today
    const today = new Date();
    const dateString = toISOStringWithTimezone(today);
    cy.get('date-picker ngb-datepicker .btn-primary').click();
    cy.get('date-picker ngb-datepicker').should('not.exist');
    cy.get('#date10').invoke('text').should('contain', dateString);

    // click Clear
    cy.get('#date-picker10').click();
    cy.get('date-picker ngb-datepicker .btn-secondary').click();
    cy.get('date-picker ngb-datepicker').should('not.exist');
    cy.get('#date10').should('contain.text', '');
  });

  it('should keep Today within the date limits and update it after the date changes', () => {
    cy.clock(new Date(2018, 0, 14, 12).getTime(), ['Date']);
    cy.get('#date-picker8').click();
    cy.contains('ngb-datepicker button', 'Today').should('be.disabled');
    cy.get('#date-picker8').click();

    cy.clock().then((clock) => clock.setSystemTime(new Date(2018, 0, 15, 12).getTime()));
    cy.get('#date-picker8').click();
    cy.contains('ngb-datepicker button', 'Today').should('be.enabled').click();
    cy.get('#date-picker8').should('have.value', '01/15/2018');

    cy.clock().then((clock) => clock.setSystemTime(new Date(2018, 0, 16, 12).getTime()));
    cy.get('#date-picker8').click();
    cy.contains('ngb-datepicker button', 'Today').click();
    cy.get('#date-picker8').should('have.value', '01/16/2018');

    cy.clock().then((clock) => clock.setSystemTime(new Date(2099, 11, 31, 23, 59).getTime()));
    cy.get('#date-picker8').click();
    cy.contains('ngb-datepicker button', 'Today').should('be.enabled');
    cy.clock().then((clock) => clock.setSystemTime(new Date(2100, 0, 1, 0, 1).getTime()));
    cy.contains('ngb-datepicker button', 'Today').click();
    cy.contains('ngb-datepicker button', 'Today').should('be.disabled');
    cy.get('#date-picker8').should('have.value', '01/16/2018');
  });

  it('should not submit a form when using Today or Clear', () => {
    cy.get('#date-picker2 date-picker').then(($picker) => {
      const onSubmit = cy.stub().as('formSubmit');
      const form = $picker[0].ownerDocument.createElement('form');
      $picker[0].before(form);
      form.appendChild($picker[0]);
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        onSubmit();
      });
    });

    cy.get('#date-picker10').click();
    cy.contains('ngb-datepicker button', 'Today').should('have.prop', 'type', 'button').click();
    cy.get('#date-picker10').click();
    cy.contains('ngb-datepicker button', 'Clear').should('have.prop', 'type', 'button').click();
    cy.get('@formSubmit').should('not.have.been.called');
  });

  it('should preserve the time when changing the date and preserve the date when changing the time', () => {
    cy.get('#date-time-input9-date').click();
    cy.get('[aria-label="Monday, July 25, 2022"] > .custom-day').click();
    cy.get('#date-time-input9-date').should('have.value', '07/25/2022');
    cy.get('#date9').should('have.text', '07/25/2022 22:45 PM');

    cy.get('#date-time-input9-hours').select('11');
    cy.get('#date-time-input9-minutes').select('30');
    cy.get('#date9').should('have.text', '07/25/2022 23:30 PM');
    cy.get('#date-time-input button.btn-outline-primary').click();
    cy.get('#date9').should('have.text', '07/25/2022 11:30 AM');
  });
});

const toISOStringWithTimezone = (x: Date): string => {
  const hoursDiff = x.getHours() - x.getTimezoneOffset() / 60;
  const minutesDiff = (x.getHours() - x.getTimezoneOffset()) % 60;
  x.setHours(hoursDiff);
  x.setMinutes(minutesDiff);
  return x.toISOString().substring(0, 10);
};
