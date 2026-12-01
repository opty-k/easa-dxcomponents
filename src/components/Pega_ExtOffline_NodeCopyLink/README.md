Node Copy Link

Purpose
Renders link which - upon cliked - creates copy of current item and insert it within list next to it.

Why a custom component is required
There is no OOTB functionality for that, only one avaiable is creation of new empty item at the end of list.

Supported contexts
Embedded Page List, also lists inside lists - allows for creation copy of tree node.

Configuration
value (property against which component is rendered) - should contain new item payload in JSON format e.g. {"ID": "1-1", "Title": "Item 1 (copy)", "Description": "Phasellus congue lacus eget neque.", "CopyIndicator": "true"}
displayLabel - text to be rendered as link label
insertReference - reference of list where copy should be inserted e.g. caseInfo.content.Checklist[0].CoveredParagraphs - NOTE: indexes are zero based
insertIndex - index at which copy should be inserted - NOTE: it's zero based
tooltip - text to be rendered as link tooltip
name - if set to "on" debug will be printed to console once link is clicked 

Be aware that above configuration paramaters depend on tree structure - especially insertIndex - so they need be recalculated when tree has been modifyied e.g. node copied

Known limitations
Assumtion is that we copy only leaves - no support for copying of node witch children. 

Owner
piotr.kopyt@pega.com