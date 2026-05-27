import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import NexusHome from './components/NexusHome';
import { INexusHomeProps } from './components/INexusHomeProps';

export interface INexusHomeWebPartProps {
  userName: string;
  userTitle: string;
}

export default class NexusHomeWebPart extends BaseClientSideWebPart<INexusHomeWebPartProps> {

  public render(): void {
    const element: React.ReactElement<INexusHomeProps> = React.createElement(
      NexusHome,
      {
        userName: this.properties.userName || (this.context.pageContext.user && this.context.pageContext.user.displayName) || 'Welcome',
        userTitle: this.properties.userTitle || 'IMF Staff',
        context: this.context
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: 'Nexus Homepage Settings' },
          groups: [
            {
              groupName: 'User Settings',
              groupFields: [
                PropertyPaneTextField('userName', {
                  label: 'User Name (overrides logged-in user)'
                }),
                PropertyPaneTextField('userTitle', {
                  label: 'User Title'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
