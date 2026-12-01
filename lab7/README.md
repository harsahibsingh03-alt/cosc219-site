# COSC 219 — Lab 7: Trail Tracker

The click listener is attached to the list because its buttons are replaced on each render, and delegation handles clicks on newly created buttons and their labels.

Without guards in loadTrails, corrupt JSON can throw an exception and prevent the app from loading, while missing or non-array data can break rendering.


## Run
Open index.html and check.html using Live Server. Run the self-check before adding real trail data because it clears the storage key.
