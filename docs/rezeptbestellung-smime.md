# S/MIME-Versand der Rezeptanfragen

Die Rezeptanfrage darf nur direkt an ein von der Ordination kontrolliertes Postfach übermittelt werden. Eine normale Browser-Mail (`mailto:`) ist dafür nicht vorgesehen.

## Geplante Konfiguration

Der Versandadapter soll die Anfrage serverseitig als S/MIME-Nachricht verschlüsseln und anschließend über einen TLS-gesicherten SMTP-Zugang der Ordination versenden:

```env
RECIPE_ORDER_MODE=smime
RECIPE_ORDER_SMTP_HOST=smtp.example.at
RECIPE_ORDER_SMTP_PORT=587
RECIPE_ORDER_SMTP_USER=rezept@ordination-reiter.com
RECIPE_ORDER_SMTP_PASSWORD=...
RECIPE_ORDER_FROM=rezept@ordination-reiter.com
RECIPE_ORDER_TO=rezept@ordination-reiter.com
RECIPE_ORDER_SMIME_RECIPIENT_CERT=/run/secrets/ordination-rezept.crt
```

Das öffentliche S/MIME-Zertifikat des Praxispostfachs darf im Server hinterlegt werden. Der private Schlüssel darf nicht in das Repository gelangen und soll ausschließlich durch den Mailanbieter bzw. eine verwaltete Secret-Infrastruktur geschützt werden. Für eine verschlüsselte Nachricht genügt das Empfängerzertifikat; eine zusätzliche Signatur wird empfohlen, benötigt aber auch ein geschütztes Absenderzertifikat.

## Vor dem Produktivbetrieb

- Zertifikat auf korrekten Empfänger und Gültigkeit prüfen.
- SMTP-Anbieter, Serverstandort und Auftragsverarbeitung prüfen.
- Mail- und Server-Logs so konfigurieren, dass keine Rezeptdaten protokolliert werden.
- Anhänge und Betreffzeilen dürfen keine Gesundheitsdaten enthalten.
- Test mit abgelaufenem Zertifikat, falschem Empfänger und SMTP-Ausfall durchführen.
- Speicherdauer und Löschung mit der Ordination dokumentieren.

Der aktuelle API-Endpunkt lehnt Anfragen ohne konfigurierten sicheren Übermittlungsdienst ab. Damit wird verhindert, dass Rezeptdaten versehentlich unverschlüsselt per E-Mail versendet werden.
