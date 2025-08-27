/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["navigation/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
