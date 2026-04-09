export const SAMPLE_CLASSIC_MJML = `<mjml>
  <mj-head>
    <mj-attributes>
      <mj-all font-family="Arial, Helvetica, sans-serif" />
      <mj-text font-size="13px" line-height="1.4" color="{{textColor}}" />
    </mj-attributes>
  </mj-head>
  <mj-body width="600px">
    <mj-section padding="0">
      <mj-column width="80px" padding="0 14px 0 0">
        <mj-image
          width="80px"
          height="80px"
          border-radius="50px"
          src="{{photoUrl}}"
          alt="{{fullName}}"
          css-class="profile-photo"
        />
      </mj-column>
      <mj-column border-left="3px solid {{accentColor}}" padding-left="14px">
        <mj-text font-size="17px" font-weight="700" padding="0 0 2px 0">
          {{fullName}}
        </mj-text>
        <mj-text font-size="12px" color="{{mutedColor}}" text-transform="uppercase" letter-spacing="0.5px" padding="0 0 8px 0">
          {{jobTitle}} &mdash; {{company}}
        </mj-text>
        <mj-text font-size="12px" padding="0 0 0 0">
          <a href="tel:{{phone}}" style="color:{{mutedColor}};text-decoration:none;">{{phone}}</a>
          &nbsp;|&nbsp;
          <a href="mailto:{{email}}" style="color:{{accentColor}};text-decoration:none;">{{email}}</a>
          &nbsp;|&nbsp;
          <a href="{{website}}" style="color:{{accentColor}};text-decoration:none;">{{websiteDisplay}}</a>
        </mj-text>
        <mj-social font-size="0" icon-size="20px" mode="horizontal" padding="10px 0 0 0">
          <mj-social-element name="linkedin" href="{{linkedin}}" />
          <mj-social-element name="instagram" href="{{instagram}}" />
          <mj-social-element name="facebook-noshare" href="{{facebook}}" />
        </mj-social>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>`;

export const SAMPLE_MINIMAL_MJML = `<mjml>
  <mj-head>
    <mj-attributes>
      <mj-all font-family="Arial, Helvetica, sans-serif" />
      <mj-text font-size="12px" line-height="1.5" color="{{textColor}}" />
    </mj-attributes>
  </mj-head>
  <mj-body width="600px">
    <mj-section padding="0">
      <mj-column>
        <mj-text padding="0 0 4px 0">
          <strong style="font-size:14px;">{{fullName}}</strong>
          <span style="color:{{mutedColor}};"> | {{jobTitle}} | {{company}}</span>
        </mj-text>
        <mj-divider border-color="{{accentColor}}" border-width="1px" padding="0 0 6px 0" />
        <mj-text padding="0" color="{{mutedColor}}">
          {{phone}}
          &nbsp;&middot;&nbsp;
          <a href="mailto:{{email}}" style="color:{{accentColor}};text-decoration:none;">{{email}}</a>
          &nbsp;&middot;&nbsp;
          <a href="{{website}}" style="color:{{accentColor}};text-decoration:none;">{{websiteDisplay}}</a>
        </mj-text>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>`;

export const SAMPLE_BOLD_MJML = `<mjml>
  <mj-head>
    <mj-attributes>
      <mj-all font-family="Arial, Helvetica, sans-serif" />
    </mj-attributes>
  </mj-head>
  <mj-body width="420px">
    <mj-section background-color="{{accentColor}}" border-radius="8px 8px 0 0" padding="14px 18px">
      <mj-column width="56px" padding="0 14px 0 0">
        <mj-image
          width="56px"
          height="56px"
          border-radius="50px"
          src="{{photoUrl}}"
          alt="{{fullName}}"
        />
      </mj-column>
      <mj-column>
        <mj-text font-size="18px" font-weight="700" color="#ffffff" padding="0 0 2px 0">
          {{fullName}}
        </mj-text>
        <mj-text font-size="11px" color="rgba(255,255,255,0.7)" text-transform="uppercase" letter-spacing="0.5px" padding="0">
          {{jobTitle}} &mdash; {{company}}
        </mj-text>
      </mj-column>
    </mj-section>
    <mj-section border-radius="0 0 8px 8px" padding="12px 18px" border="1px solid #e0e0e0" border-top="0">
      <mj-column>
        <mj-text font-size="12px" color="{{mutedColor}}" padding="0 0 3px 0">
          {{phone}}
        </mj-text>
        <mj-text font-size="12px" padding="0 0 3px 0">
          <a href="mailto:{{email}}" style="color:{{accentColor}};text-decoration:none;">{{email}}</a>
        </mj-text>
        <mj-text font-size="12px" padding="0 0 3px 0">
          <a href="{{website}}" style="color:{{accentColor}};text-decoration:none;">{{websiteDisplay}}</a>
        </mj-text>
        <mj-social font-size="0" icon-size="20px" mode="horizontal" padding="8px 0 0 0">
          <mj-social-element name="linkedin" href="{{linkedin}}" />
          <mj-social-element name="instagram" href="{{instagram}}" />
          <mj-social-element name="facebook-noshare" href="{{facebook}}" />
        </mj-social>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>`;

export const TEMPLATE_CATALOG = [
  { id: "classic", name: "Classic", category: "corporate", isPremium: false, mjml: SAMPLE_CLASSIC_MJML },
  { id: "minimal", name: "Minimal", category: "minimal", isPremium: false, mjml: SAMPLE_MINIMAL_MJML },
  { id: "bold", name: "Bold", category: "creative", isPremium: false, mjml: SAMPLE_BOLD_MJML },
] as const;
