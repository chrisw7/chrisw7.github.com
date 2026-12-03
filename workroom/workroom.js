/* _career-history.js */
// Entries are ordered by end date. Waterloo placements overlap the BASc.
window.careerHistory = [
  {
    id: 'queens-phd',
    org: 'Queen’s University',
    role: 'PhD · Electrical & Computer Engineering',
    dates: '2021–2026',
    kind: 'Education',
    summary: 'I designed a stretchable frame to shield graphene transistors from strain, then measured how the devices conducted as the frame opened.',
    details: [
      {
        title: 'Transport modelling',
        text: 'I used a tight-binding model to study how changes in carbon bond lengths affect conduction, then used finite element modelling to work out where the frame would bend.'
      },
      {
        title: 'Fabrication and testing',
        text: 'I fabricated transistors on flexible parylene islands and integrated them into the frame. In limited quasi-static tests, a representative device retained about 95% of its initial effective mobility at 165% applied strain.'
      },
      {
        title: 'Teaching and shared facilities',
        text: 'I gave guest lectures in microfabrication and sensor fabrication, served on the Nanofabrication Kingston Technical Advisory Committee, and taught as a TA in algorithms and in sensors and actuators.'
      }
    ],
    art: 'sheet'
  },
  {
    id: 'queens-graduate',
    org: 'Queen’s University',
    role: 'Master’s research · Electrical & Computer Engineering',
    dates: '2019–2021',
    kind: 'Education',
    summary: 'I joined Shideh Ameri’s new research group. My labmates and I helped equip the lab and develop processes for the available cleanroom tools. I was promoted to the PhD program in 2021.',
    details: [],
    art: 'frame'
  },
  {
    id: 'waterloo-basc',
    org: 'University of Waterloo',
    role: 'BASc · Nanotechnology Engineering',
    dates: '2013–2018',
    kind: 'Education',
    summary: 'Our capstone team turned graphene-infused Silly Putty into a pulse sensor. My research placements during the degree follow below.',
    details: [
      {
        title: 'From mask to actuator',
        text: 'Our group designed and simulated MEMS actuators, fabricated them in the student cleanroom, and tested how closely they followed the models.'
      }
    ],
    art: 'waterloo'
  },
  {
    id: 'harvard-wyss',
    org: 'Harvard University · Wyss Institute',
    role: 'Laboratory Research Assistant · Aizenberg Lab',
    dates: 'May–Aug 2017',
    kind: 'Research placement',
    summary: 'I designed experiments and built the data acquisition system for measuring the filtration performance of liquid-gated membranes.',
    details: [],
    art: 'membrane'
  },
  {
    id: 'mcmaster-cpr',
    org: 'McMaster University',
    role: 'Biomedical Engineering Intern · Deen Lab',
    dates: 'Feb–May 2017',
    kind: 'Research placement',
    summary: 'I built a CPR training prototype that used accelerometer data to give real-time feedback on chest compressions.',
    details: [],
    art: 'cpr'
  },
  {
    id: 'mit-karnik',
    org: 'Massachusetts Institute of Technology',
    role: 'Laboratory Research Assistant · Karnik Lab',
    dates: 'Sep 2015–Apr 2016',
    kind: 'Research placement',
    summary: 'I fabricated single-layer graphene membranes and built the acquisition system used to investigate how much pressure they could withstand.',
    details: [],
    art: 'membrane'
  },
  {
    id: 'guelph-xafs',
    org: 'University of Guelph',
    role: 'Laboratory Research Assistant · Guelph XAFS Group',
    dates: 'Jan–Apr 2015',
    kind: 'Research placement',
    summary: '',
    details: [],
    art: 'guelph'
  },
  {
    id: 'mcmaster-ecg',
    org: 'McMaster University',
    role: 'Hardware Engineering Intern · Deen Lab',
    dates: 'May–Aug 2014',
    kind: 'Research placement',
    summary: 'I repaired prototype boards and measured noise and power consumption in contactless ECG electrodes.',
    details: [],
    art: 'ecg'
  }
];

;
/* _motion-marks.js */
window.institutionMarks = {
 "mit": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAE1UlEQVR4nNWaS08lRRTHf9UXBgENKCFEHV2YzGpUoglxRmAWbPgC83CBfoNRNPEVxYUL1Cgr9QsoC40mJHwBklHjYEAXjgtkp0FhMyLMgNxXm9Oc0xbFvVfugxn6n1Squrr61P/UqaquOlWO+hEBDih5eWeAC8A54AngIeABoFPf7wI3gT+An4HrwLfAiicjB8RAmWOC00oMp4GXgW+Aba28nnBbv30FeCRQROpqKaTVDY8BnwB/B4TEIkWNyxUIl4My/juR9anKrlRnU2jTuAN4C9j0Kq5F+P+CKVQIFHlH6/Lrbpr8k8CiV1GhQdK1lCl4zz8Ag80qYR9e8fp4q4nHNRSROp9rVAn74MWgu8R3KBS99Ev1KhGST/q5cy6uFkICzZZz+2VtwMfK5UhK2DR52SN/nF0mPkKXMiUuBxwTuGDakg8e1x9Np3OOOI6jrq4uZmdn6e/vp1QqEUVREre3tzM3N8fMzEySLhQKjI6OMj09nZYTlMtlcrkck5OTLC8vp2WnpqYYHx9P0vLeyq2trTExMUGxWMQ5V45j4c8/wDPADY9rahKn4RTwGdCtJky0bWtrY2xsjJ6enkMmW11d3ddeyQ4MDDAyMlLRvH19ffuVuf12GxwcZHh4+FC5jY2NtIySFS5dyu2cPkuBOAoKvQY8pWZLTSUtsLW1lbSqtJbEe3t7Sby7K6uE/2Dv8/l8EvvfSIv62NnZOSDLym1vywR0AMKlqNxeVa4J98gzx6PAG5rOHZKQy1UM1vIGablqZb1WTa2WO4JMTwnh9qZylXRSMjGFku/WFy1fi7QATrkJx9eVs7Ou8yAwoZmHWv8EIaccX1DOJbOV/PHu8wbHSYVTjvfqCiFd2180k3Dy4ZTrRVNANiNP64uWLWGPEZFyFc5nIt1J3XOCB2+1wSy7vQuiwHl9kfzuMoJY4/OiwFl9yELrE3A9Kwo8HGRmAU7j05F6D/zMLMBpfH+kAzir6MzCtFkTosDB5WS2sCsK/JXhafSmKLAWZGYBscZrosAvQWYWEGt8QxT4PsPT6HVR4JpumKOMWCH2Jp9rkvgV+NFzYzQF2zb620JLh1vKBmFuHuG8al6Jr4Bnm7GAuEQECwsLDA0Npc++Eisr+8cB4bs6YfuWr+XBFPgSeFd3Og1tbNR3w+bmJktLS0cq2wBsyytuiy8kI9KMP4HPK5y81A3zSkiLh6EFXaikHMU/tC7cbeBK5gfArWYHs7Su+Hakm4ShiZb3B+8t5Zo6thL/CvAb8L7n5DoAc1KFoZn+XC6Xq8qtAHNmvQf8bv4smyrMmfUh8JOOjVSKmL63tzfpGuLXlLijoyOJxW/aKLq7uw/IMtkVXJgl5SQzz0eekysdxOYNzgPP62lMp1lHXH7z8/OJb1O6gSgkrSQ+U3HWJgLq6B5WdnFxMVFCXI5C3GSvr6/78myvflu55Wt1c3NqXTqB7vVLAceqMKtc9Q84oiiKK4VKBxdHDc65ijIlNHrAUU0JU+ROtXzRS1+tl3yohJyMbN2lQ74rjZK/28esi1pnU+QJBs2pKgfdjQ50G6DF4KD7ba3Lr7vlVw0+bvFVg83jvGpQ67LHZBOXPWRJIHsRkSGyDHVd9mhkdVXtus2od91GvH2VrtvI/tuu23zXius2/wL2gEdzs6spDQAAAABJRU5ErkJggg==",
  "source": "https://www.mit.edu/themes/mit/assets/favicon/apple-touch-icon.png"
 },
 "harvard": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFHklEQVR4nO1XX0xTVxj/ndt7b8ufpoJF5U9BEQTDX30Q1Ii8KJrgso2Fh5H4IHHJ3syWJUtM9rBlb0v2tsQHn5hbTMbmQjKD4j8EVLQFRTtLtUJXC7TQCoXS23t7z3IO64abkkJY3MN+yWnv+c453/e7v/Pd79xLmk41401CeKPR8R8gIL7KaO10fW2DXLuegbxQh2ZadnyUEgEb5NoqKjWuJwGA6jNr2QK6zraUFGCIg+JxQw1stVUoSDfD+9SDbduLYZKNeDTlR+jefZTZR/lcZ/U2pNVWoNpWhMWFBYQnA8gvKsTz+VkEPWOwXuzHqghQ6JipLsWhE8dhNpuxZ88eDA4O8n+GbIcD7q1FCE5/C1CKHceOYEdtNerr67GwsACPx4OqqirY7XYkEglcex5A4sGvqRPQWdM0vrinpwdZWVkYGhrC2NgYampq+BxVVQFJhB5TQAn43DNnzsBms8FqteL8+fMoKSlBPB7n814H4VVGAwSYnR4sLi6ioaEB3d3dKC4u5mOyLEPXdYQnJpH9xAerL4jIVACCIMDr9cJoNCIjIwMGgwGUUq5Iut0Jw2oIMBDWCEFmZiZXwGKxcPvExAR3TDUNSUgGkdsYybm5OUQiEU6SqaJpGgTubRUEVKonEq1HeXB2Z21tbTxAa2sr9u3bxx2X7KpB+MBuBPdWIb+inK9rb2/neZCbm8vnsjU5OTkQ3m+Gwjf2nxBfaSWYCfx8CQtbNnIVbty4genpaYyMjPD+zMwMhPkoEn2DMBkkjJQWQZEMcDgciMViSE9P58kbCoVgMpkw9v0FiCDRlAlEiD6+U9ExNzIKyWSCwmTMNMH96Ao2ZGRAIALiEwFspSKgUfgeuLApfwsUXwDe0DTyCgoQDr3g6s3GFFRQGfegTKZMwEd150EQpF27h1RQMOwGWAOwmf3cXbpejiDRXCnnwEOi3J1/zZ6tBSoo7kMbTFkBr9frnLCZJ0upsGW5/YEtG6R0Kyo3bgIkCZNeLzawJEvoMBhlOKf8MPqDKHsy8ZI/H7SIajTcSZlA06lmGvjhSVcppJNJ21MZ2HzsMHbtrUNj49I51dfXh/379/PEZOjt7cWdK9fg93UhL5b401+AJLq2N5crKRNguE2Ujt3UeDINhG+GpXEvrIUFkCQJHR0d/DlnGe5yuRAIBHiBYkVoY14uosWFgPMZ9xMDxW1BPZuFVRainJaKm26ow8lJ1ku34B8b54ErKyt5Y4/awMAAz/ZgMMiVmHK5kf1HcIZRErdnvbPz6uviCFgBdkPsC3YqJiEaZX4GsPoejUbh9/shiiIvTIzEUoX8S/ooKAagnl4phrjSYM+456dq286bu6nxwLPSPNisVh6wrq6OjzPZk9cM/f39sBQVwFuaj0L3cziI8mN6S3n3mgk0nWqmly88/CBfEx1mnaTFYwo/cK5fv87venh4mFc7dvCw3PD5fKziwTy7AA9RJy/J6oclKwUAQFJ5LTd2Pj7xFs04O95UD9FihiyKUJU4NFnCi3AIlvQMGISlI8cSnge5eiveiflDaS0VvVgPAgzWztGvDtO0j9kdJsHyg/WXJ9IsdP0XRI+r75Wfw3q+lp/7bfSTK2Txm+VJKf8teBh64iJZbE81OEPKCiSxodN1+iBN+9wC4SXyfmiRy0Ksjbxb3vWvfpi8aCn7slOIHHFD9bE+02OExB9+J8zVrzY4w6oVSGLsottcF6Wf6oRIfYLyWdnblbG1+CH/f5ziDeN3P4QrHUzeYSkAAAAASUVORK5CYII=",
  "source": "https://www.harvard.edu/wp-content/uploads/2020/10/cropped-logo-branding-compressed.png?w=32"
 },
 "queens": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAJSElEQVR4nOWZeXBV1R3HP+fc7W1JXl4IYQlLAAvBaIhWo6XiUrWtFpEpOEzbUUZnxH2ZjtYu+IcWsWqVEVqdou04bkPF0WqttXUcrI4KjJigBQlI2USSkJf3krflvXvv6dwToNX2j8QkdDL9zdw35537Pd/f73vW35wrlFKKUWySUW6SUW6SUW6SUW6SUW6SUW7mYMDBfqtcb+SiAYRpIAaDH+3ngDkQUKBRCEEyneKFVY8QKvkghB4RT/9+AQ8Yen7296WPIhi3/9azBkLXC6XIW5KFt1xLoiJ+zOewCujo7mbH3av5iifoxacci/JjIfxLSPC/B5deXP2/HJMyTNTnxAYdoDQmjUsZkjZD0XnFkuEXcNScAD6pDPeMLiJVPj1vhKk7WI1r+gilBwUlFLZr0JHoRp7Xqdvl3qimLllJ0fQQShBMWiXALEk+re0gem6WUpeAd8dgDy6kwaFdw6cyZTHdMhHxEql0mIjr46tggkgKRXFEhWJSe5Sw2dMvoD0KnsLQ7yBkByPhIz2oTUWIV/Sg0haplKV9jJgAXynChkQ8M5GsgIjjs06kKCgTQxWYUetS8mQwoRG+wHsppCeXrE6ipEIpgW347Dpk4okQIeFyQTpG9r6pRBWE40XtY8QEBBbQ21GFMCS9xSK/jlVQrJgKqSQrL9nIjYsEqaQgHFO8s70fP7ce8hlBPKFY8zz86qnToSKB3bOHs3vzlJWFsbxgqR+ng0z54AcbEQrHtTGFiVU2lhXrmtjxoWLiGIt40WDTwRibD8Z0Oahr+0jx83VzsGJjMaWJ41qaI+AKOI//SSwN6uM7cfN5lFEiY9ayeFUdmXSB7YcEScfRT1AO6hY/VEfGqEWZJd2mPr5LcwwphC/b0JCKdM5g+WUZLm1oxU0Z2NEiu5P1LHs4wYefueT6IFdAl69ZneCTZL3GBNgFJ7ayfHFGcwRcx11AYJ6nEKbDYze2UxNpo5izsROKZzY28ckek4utDBfZGXbvMXn6vSb9LsCMi7bx25vbEZaD7w0tERi0AJ0P6aMTDAMyWUXVlBAv/mgnZuEzPFdiVIa559VGdu3z9BOUg7rgnVP8jN/fspPEhBDZfLAZ9HMFnMdlEZvBVuhJTE9ieJJYDDp2KLJJk5WLtuKlc0jDJycmcv+GaTywoY6smKjrgnc3nd/KpAkGfhakBNvv59KcumcGGc9gwIaSdNgFWs1eCqFgChkcOuDz3nMxDmwL0/zdJIuat7B+41zMeA5XVvY7kTlKSZtr5r5P01dhxcZy1takCNsG2+0MHZUedh46hKV9jJiAYK25+JQt6WDCJJ8taxLUSZNU1tBD6abDPHFnko+ubyNe7rL2yk90TrPsiRmkQgZnNfew6VAFrq94bLOD2eFTGpdj6g3d9O6VuM+N1z6GXUB/sga+BWP6IlRvHovY5zGlPUbJ6WXm93px3zWZ8I0SJelwxbz9vL41yrhEf95TZvTy7eZeZEWY3naF43scKFpUlXJM64wTetsk3G5o7sCH9jmARG7AAo7mwZblIGyBs7GSPmFQafbx+j4BJ4UoTM7ydqaM7F+6efDPpzK+spuH/5jVAjpyZTz42hRaz9nE9MYIb2yD289zeSEpyeYsjFdqMD0PMdbDtp0BhTQ4AUcsFAnjR8OQyWGGFYUuwRk1gmkzC6w94LD0hBRXrplMZ18tXekqtr58gm5nVCg8L8ySNXXcu3Q/hhVGhHzSSUlIgIy7qJyHH43gRMKDEjCgFXN0OGPRGMbYBG6fqxOzqDBIfWoyt0GxpDHP3esqeP/TBuyyIn4+woUNLVx4YgtePoJVUeTdPQ08sL6cK5oLeDlB5qCpOfwg8etzkdUJyiKxz/kcFgGBKc8jKiShEyZTcIsoBDFHkv44hCq6HDhosX5TE3Zc4BZtErKNH89P85MFaV32+mysCni5pYmX3jYxKNHzcZiYLTVXwStiTZtIREiUN/DEaMACjqa5Vac1kqKotztpKWoOx7jncZ9bXzgJGS/D9yV+72F+c3Urz7+1kPV/W8jaq1t1nVISUV7GzetPZsXjPjWHo0hbaa5uVWRsc9MRXyMgQASnDjDzvK9zOBLC9HzywqdeOTz7VC0ZMR7T8nC7+rhnUQuXznMojX9PP5ee7bBycYt+Z1keWTlOt5mlHM1huj6HoyFmnT/vc76GVYAMSH3F7Nkn4n6tgXwmi1QGfRhci4FRaqeYdpg/5wPmN+doabMIjU/pp2WHxfzTc/pdMW1rbNCmD0Nz5LNZvDMbmD17tvahfY3ELuQpH1sanHzdUlrfvBom5inE8lR12nyzo51d9e2sXNLJL/9excKpOc61MrrdwaLF820J7l3SyY5HtzB9m0LU5HinuptwJoza2UfjdUuxEXjKC7pjwDEN6tw2DAPl+8xbcBG55jOpntnOBT/MEpqqWJaLcVXFIXa5JkXH4R85m/Kwojyk2J0zKTkOO0smV5Uf0lhniq/bBhy5M87UnAF34IORvNjyfV8PcevWj/jD+fM5LR6i1OVQ7pm0Zzx2nLOXpstKvHWgHL8zhwx2wzERzprUw5Z1FrM2TKEmZpA2XOyqPjanClzy15eZ09hwjHtEs9HAge95NJ7cQP3dd7J/Z44qFSKnPMaVSWZumMz2p0N8f1aSCZMNxk0y+EF9km1POszaMFljAuwYFWL/ziz1dy3vD97zBh38kK4WfddFmCaP3LGcyC9+x4xELT1ekYgUdKdh75QumJdEb4hvVlK3bwyVFZDzFeWGza7kfrK3LeW6+1agXBdpDvp+YWgCdDPfp2QYPHrTbURXP8us+AR68LCEwstLdpVyGjvDimCEfUpK6Ju8HamDZG5YwrLV92MHh5aUAz55h03AURHBnWZJSp5ceT+9P1tDo1OBdKJ8UNaONyelcbIlzim9Nfh9WVr70sTuup7Lf3o7lu+jhPjSwQ9ZwL+LCHrxtVf+xPu33kX9zg7MRITILYc0JvvQeLzuLNumV3Pqqjv51ncu1qOnhhj8sAg4JiRIhw2D/d1dvHrvKnoff5ExXf1Xi4cT5USvXMBFd9zM5KrqY9jhsGH9PqB3kiOBfbx3N1ueeE6XT7l8MbOmTvsPzHDYsH/gOLq4v9jDQa8PZbEe9y80waEU5DXapPhSe/z/xScmySg3ySg3ySg3+b8OYKj2T1/6LtejwYYuAAAAAElFTkSuQmCC",
  "source": "https://www.queensu.ca/resources/assets/icons/apple-touch-icon.png?v=15"
 },
 "waterloo": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAOTklEQVR4nN2ZB5RUZZbHfy9UruqujnTTpA5EyYogiAIC5hF1UBAYAwxmYMSDqxJE1rBKlFFcw4gYRnBRcFHHUQ+KigsGEEVAog1NJ+hYud573573Nd0zeKRBwNnj3nOqX1e9L9z/Td+991OEEILfMKn8xknlN056cy8brEug/Ov4OYrs3RWleRkrv3Uf0H/uR8uyUFWVDRs2svSZ+WRlBEgmTGxVNApEWPLrkT//9JQvG97Ln9WfvLOOfFdA2EuqtqaPjFVAdSnyd0xBKAp33zuH1q3zpDUo9oATAdColN17SuiS+Qljrm1NNJZEU8GMNiyueZWmje0NRVKgqPbmQjKhemwOwYoJrKRo4O7IOxucPV4LKIgEKM4joJMQ3WeipKiktFZ5aFE1pWW1vxxA00vNiT89SHoihb2vhfEVqGQOcqJnqdRvTFLzaZJYiYm/h07LUW6MeoHuV4gdsKh+N4GeopB2tgNHjiqBaD6F6B5TPp1tVao+SFC32ZCMB3roUhs7bwuReo6D/Bf9BNNUvF7vEe38vCc2C8Dv91FjWJjhJLufDOFroxIYmErlGzFixaZktHhFlLZOD4FiDVeuSvUWg+9uqidWbaKioHtU0i9w0P4BH9WbDXbcF6bwfi/GOkHdVwbJKovSD+N0nOYnecjC20chUpFEhAxUDRwOx8mHUUVVsRICLV+j+9KAlFTt+iSONAU9VUVxKLQb6yG2z6JidRw9oLB7dgRPG43Woz20uMRFu6ke8sa55ZzkYYFZJ6h8K4GvUCNzuEOaYtuRHuo3GTiCCm0meGhxpQslSyEathCNznRSABSFcKRhVPpgB4UzfOycHia61yRzuJMWI5xYCahen5TOGfnBQNHgjGcDFD3oo/ABL63Guwl006WfePI1eq9Kxd1SZdvUEI6gSkovndqvk9RvMUi/wIlRb+HvpEFSYFgaHo+7WQA/a0KN9uZ2e3H4HJh7TL57LETXxX7OeCbAnsci0nwOvZ0gWmKi6gqB7rrUiq+9xo/zI7Sd7EHzN0gdDawqQckLUTKGOCmc7cNbpLH7oYj0AQtBsJdDrlHxZhwtRZA9TJNngO48BRNSFZVYEpIVFhXvxfnm2jrCP5i0uslNeJspmffma7jbNti/MKB+qyFNy5mrYsUbwqTmVihdHufQ3xOUvBTDrLPIGenCmamQ2lsna4iTYL8GJ7bXN+rsqCVIJHV0tfmDrFkn9ng9GDEdd1eVwmk+rGqLkM2gBr6OGsJwEuihYcXAadvsPhNHhoqrpR3cG05SSQIyL3bKuTbgTVfW4T9Dl2ZYtS5J7ZdJMi5wogQU/F00hGmHWgtFc+M4jgaaNSGP1008roJT0Hq8G4cdtw1BsloQ2W0SL49x8JW4DJGp/XRa3OiWpmWHTyMOTqeCQJCMC5yZKu0f8jVEqo+S7FsYRdGRWjESAqPWIrLVoPYrg3aTfSTCBkJx4TwVE/IHfMSTOqiCeInFtskhaRZlr8X5dnw96ec5yRzmQHHA7jkR9t4fJnbAxNtdx6UplFQaVNdZeLwqQgfdp5CsEmQMddJtWYD8e710mudH9yrUfWmQKLXwFGiIEESiBorqwe3SGvKxY5wDzQLweb0kTLdMLcpWxDn4eozip6JUfZzA30Gj9K8xylclZCi0IgJXnkruH9z4MlQ+/yrK1X8qZ8y/VbBjbwJvQMUwkBo89LeGOfVfG1SsSVA03UfVp0mi+y06POIjXmwRDptoDj+6Zp/4x07XjgPADVoK0bBBWh8n2Re6MKoFrhYq+VO9+LtpaCkK3gKNLs8HaHG5C7dHYenyekbfXcreH6v44pvD/H5SGW9/EMabq1GzwWDLzXVEdpqEvjeI7TUJbTFkilG8OCo/npYqkbiJ7k6TfDQH4Jg+YB8gXo+G4kilpvogeef7CJytojoUNDeEtpsU3OuTTrlnURSHCfGE4IG5NTy7sgKv0+LhR+dQdfgQ//HoPCbMSHBPWRYTz/QR7KSzdUoIb65K+hAH+5+OyqRdUS38PXXSB7nYujZJIJh5BMBJRKGG5Anc/hyqareQZ59VCVBVQe0XpvQHm9wdNQa8GaTYNLl7ciV/W1dOpw65zJ2/gCFDh8ox7fILmH7f/cx4/ADbr8phzuJUgopC3AOqCWYEGdnqNxtUvpMgu7+HiiqTYHpLjkfHNKFG1BlZrThYkQRHQ/ap6ArJGoEREXjaa/R+PMCnlXF+f2c57358gIsu7MfKVaubmLdp1HVjWLFyJb17FrB0eTGjZ1ayPWbgz9ZQfAoF93vJusRJ4Qwvhz9IQNiiok4hL6/NyQNopJatCthfLhpGKmDFBb5uGj2eS6HXSyksebueMbcfZO/+Q0yeNIFXXnud/IICOfedNWtY/9ln8v/eZ57JylVvMXrUpfzPFwcZeXsZ//XfITxBVaYm308OsWNamPRBTsiBg6Uu2rRtK+ceKwI1C6BxUmFRe4rLnWA1FDTJhMCXpqF1VLnz3sPc81gJTqfFwkVzefTxeXg8Hml+C+bN5cbrb2Ts6Ot49eWX5FqZWVk8v3QZM2ZOo6q6jttml/LQohrceSrZdpqeq5DzOxfJ6ji1sTTats07LgB7s58ly7Lks6omIu68cbCIbeovwl8PEmLXYLF1TX9x0bmdhduZJs7pc6b4fP36pnmHDx8Wf7zpBuF1pYjO7QtFQZt2ItWfJqbfe4+IxmJN41a/+YboXFQkvO4sMe7qrqL004FCFA8W5rYhYtc7PcVdd45v4MM0RXN0TAA2mUcmT510s9ixpocQ+4eJ1U+dLc7oUCgZHHPtSFFSUtI0/pvNm8WQ884VbmdQDDyro9j0xjnig7/0Fd06FgmPK0WMvPIKsb+4uGn81u++E8MGny/cjqAYcFZHsf6v/YQoGy7eWtxJzJ+/WI4xjOTJAzAMQz6XLHlBvPxIB/HMv/cVmemtREYwQzw4a6ZIJP6x+MrXV4gOBfnC580WN4zoKiq/HCjE3sHys3PtAHHpeZ2Fx50u+vTqIT5Zt65pXk11jbh14gQR8KSKtnntxKqn+4mHJncWH67deJQQTwpA4+Rdu3aLnl2KRHpKlihqVyBeX768aUwimRRzZs8SmcEMkZ3WSjx6Vy9pCuEPzhM7bj1bbL74LHHg7n6iftN5YsofuosUb45ok5snnvvPp4/a64mFC0Rudq5IT8kQFw0dJKLR2FGmfFIA/rGAJa647Hei/9l9pJk0UunBUjF21LXSnLq0LxRrXuwrxL7BouzZAeL76/qI9Xk9xbpgD7HlirNEzVsDhSgfIp6be5Zo3bKdSPEFxdTJk0Q4FG5a7/2/vyfaFxSI6fdPP8oCmqNm02mb7DxI0zQuvGg4Xp+P7j16yN83fP45d02ZxNebdnP+OXnMnZRG6xKFb6fUkznYSfYlTtlxsHOeqrUJIkNMkiGLUZlu2j+ew92POXlyyYv88MN2Fi5+ioLCQoYOG86o0aMZOmzo8aPP8cJo04AjBcUVI0bw+WfrZYh8edmLjLrmGr79fj/jr2nN8gVZdO3hYtszEcpXxSXDZkTIk7V8ZVx2K+yaePvtIbY+EaZXvcbKxdlcOqgVH679ihGXX8a6jz+iurqastIy+g8YIPdp3Ls5Oq4GbClYpknLvDyKiooYcfnlbNy4CUXVeHhyHnfcmipLyAoDOszykaiwZK1gZ6nJw5YsJ+02ire9Rmpfh2yrHC4zad3XxSsLM3nwCQdPvlLGhJsm0r6ogIm33IKu65imKTV/XP6kI5yAGdlAKsrL6denL5lpOg9PzmbYJV5Zan5/ez0Oj0LLG93yUNKDqiw5Q9sMzHpBaIdJ79UphL5tyED9XXQi+01yRrhw+VVefjPMzEXFtG3Xgfc/+lCWsici/RPSgE32YrZEWuTkMP7mSWTGlzDsslTq90cJdNXJG+OWTNuVWdXaJJG9Jq4cjYr342Sc46DlKJeslwPdNWIlFjtnhmWnIvcaF6Eqk7Hjgnz5TSWDR85A1xqkf6J0ws3dxk51dU2YKRMvZ96UGMFUL5awZFdCdSPbiVZUyDIxuseSeZPdL7Jz/V6rU2Xv58fFUeq/Neg010/wfB0nDjZ8Xc6yj/rw56efl2n8iUpfCveEkdq+YAnS0wJcNXY6jz1XiSOgydrXXqX6kyTlK+Jo6QqVaxLsnWfnyHbxr8vsNVFmkdpXp92fPORP88hunRVViCfjPPEa3D5lOooift0LDtupbPWOuGIoes44li7bg6+Fi0TEovTVODtnhNkzKyLbhXb9W7shSfl7ccyQoGRZjOpPk9RsaOhAJEICd5rOrPn7GXbVDLp0zsc0f5n0fzEAOcFuN1oms2dP56Mf+vPu28X4cj14e2myILeLervB1WmRn8KZPvJGujHCoqlrnT3CJWsAb9DJ/D/vwpE3gRuuH3nCUee0XHA0trqrquu5Y+I4xl24g4svaE2oLI7bbnDFQA9A3Wa7AWxK39g6oZ6OC/xkXexCVzQWLNnN3ujVPLH4cSkQuwt3IgfXaQFgk+0PqmqDCDF10m0M7Liem67PJ3HIwNQEiWKLnfeH5bmQMdxBpNSi58JUhGbxwIJ9JNNu4JFHZh1p3ionxfwpXfLZzNvnQ3qan2f+spTttaOZNms3ESOBJ+DEkauiZyoEL3CgelR6LU5nT3ktf7yvjOxuM08L86fljqyx+LcZeeXV1bzz+qOMHlbDZRflktwFjiId4Yzz/AsHWftNB26ZMoeB5/ZuOhyVU2D+tABoBNEQvzX2H6hk8cIFRMreYuyVClUVBive99Kl7w3cMelmvB7nSTvsr35L+c+MbfxyK8tfepaUYDpjrp9AUUHLoy4QTxcppxPAT7XxU3A246dqMv+ye2Jb0nbqYa/+azD+/+aiW+U3Tur/NQOnSv8LIMti6XUMZ64AAAAASUVORK5CYII=",
  "source": "https://uwaterloo.ca/profiles/uw_base_profile/themes/uw_fdsu_theme_resp/apple-touch-icon.png"
 },
 "mcmaster": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAADHUlEQVR4nG2SfUzVdRTGP9/f271c5ObEayDzgprWGGTJwFgsBNvK0pXzH1os2dxam2xZIWYbWcxsS9ws4I+wlpvOzYoNBrIaC1kkK7yoS1xALxcJG7vMrhBeuK+n3d9dbA2fP747e87ZeZ5zvoeRzl7hPug6sE+6Xt0lbRVPy+TQyP1rDh0RddBTLpsfX8POw9Ws3/GCSiZGO87I4MdNTIy6MZ0LNPiv2XwSwattEhgbo+fkAJNTGdiJGtbJxvVZ5OUbeCurKX/rgPKdrJK+z/xoZoy6n4ftut73jkpg+CLjvnmC8Ww+CVxSquWpvXLn1hRrci0QwTcwwyst9ZTX7lftL5dJNGJQ9VW/6q7dLZ0t45RUZBGOxggG0sjM86YcvO4qlqJKF9MTMWZmomzbaTJ3W2f+riAK0lwRMr0Wg90RsnMMcgpMfuiYpXXhmtKSDTYVZWFaMcILCQqecJFb4Ca8KGwqcfBwiYNYwuKhrSvIL3YiCFosTmFpnr0T9eGje4S44sGcv7Fc4Ou9R9meDCwHzAcTaLrCdCiUDkPd9ygoSyMaTjB5U8dc5UmN8NPpL6SnsZUt2zOY/iNGmltDoVi9Tkc3FZMjEQxTISK4PQY3BmYpfXEtz7V2Ka3j7RYZvNBPcFq48m0IT65hK/rHFknEBAT+8kex3Bru1Tq+/nlmAxq/jbtoP9iYXFEKh1dukXjUwUI0QVFFOqG7cUynQmkKwwQxwdcTwrlCYVoJPrqT+lqVfD59rUFk4ibxoJ9/5kw0U2NlZpxbIwrLrcj2CsFpkwQJ0jMihBdjhDSLo9evLBlYwvWzp6Vpa7l9us2V+6T5mRo7/mBDofx4Yv+ykzb+CzrfbBTD1LnR3kHNuSbq8ouZm/oVVKqk+tSzXP78En0n2iTds5ZtNbuWqx/fWCaj33xnq3z9Uqn01e2Qyw3b5WL9EZv7patT3s965H8ulroMnGoVLXqbJw8dV+9sKJZVD1h4N1voBvx+NcTcooNj/u/VUPO78ufwKHvPfLncQRLDZ8/bCueqnpf69MfkDWehnK/abXPttceW7eBfNGRGdoSysHUAAAAASUVORK5CYII=",
  "source": "https://www.mcmaster.ca/favicon.ico"
 },
 "guelph": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAANH0lEQVR4nMWaCXBVZZbHf9+99+15eSGrLAHCngQB2RoaV9wQhrZQkeoGZFBKcZse7XZcpl2qp21H213pQbG1obVbabAdFdtp26WNgrYIyg6hw5IEMCGEJO+9vOXee6a+m4dFTdVUsQVPKvWS3HvPd/7nnP8557tfFCcnBjACiALTgJnAYmATkMjdkwJ2KMVhEcYAZUCjYfC162ICLiAnaoA6ieeM5ctncvXVf1x+1QXRKyZNjuG0O2TabFo7XNoSDvFOl/0tDn9bl6hx4W6lmD9mSPC6vU3Z5qZW52fA80fpk9MJQIupFI4Ig8ZVBT8cVhUqCaF8KisSDimJhAzCPsX4kWGjVz+/MePm3bt2NmRvu/ea4hWXTcozVn7Qbry9Or54y+7MfYai2ZUTA6FT4ERFG28oxc4vtqQe/ezTRGDGhDw1c2rMnDwxzxp3VsQaNjRktRzIGn2GhJwb55RUOA4vln8vYg2blEcsZLqtHe5CYJHjnpQjT1oso8sNzw7s5ZdLxkWcMUMCMqJ/QMYMCcqE6pCserhcZMNwd8k9vUQ6xrirnumnPf0ecDswMqfnhEBYJ2m8XtQuLyfYfECV2EoY2j/A6KExYlGDbFoQAVdBe9pVC64pwjmQpUfUIGTyacrh8aNyRk43AM/vZRFK9u7lreo+vvF/enOw27eX3+CgTVaESEVAdr/bxtqdaaUMRTYp+GLKLcw3TYHLBB7LVSn7ZCrRiRrvz32+FvApvfjfbr+1TMQZ6zasqZKrvp/nLn2ir3y5rEL6lVjy4ZuDRfaNkkW3lrlXXRAVv6W+zpVfreOEOXCiEdC1OwOMA37gCxgzDdwJw6uCEzB8xsb1CWPF6rj+/nzy6LBtmKqqcVsqUj8o6L99cVMmnRUNPg505ByhdZ020QuWAGN12C2DfweGVpb7peb1wfKT+cViKcQwaPWFPYJqD0+uqgg0Pv9YXx2pO3qXmefn0mbRUY7s9kp0ZAFt/Fu5nG0EioANStEJ3Ad8BRzQ1cUr7IJhmlwE1AVM1RAK0SsHKgskgZcA3+kAcASEXnwGsCA3FmhZo8cH01T4LX4KNAHD/8+zTwINQHnu9wHAvwFbTtag4xUjx4G5wPeAZuDHQA/g/VyE9Hyk5TWgXqcYMF0pLyJafgPsBoI57+vZ6XdH6e4+AF0hUPrrZkEqcgt2KpQtSFh3aIVKGWBkccMoZVqW5SildIq5IqIHuHAu77OeRwxjr23bi1zXRXIIuwuA9paZe04bdCollOOVcwTYqSyjZk7xbYWG9cAAM0BCxKd0ILQc7TSdJp6LFXXZJL7ePRncv4JE4sh0rdOo6wGlc6rrd4lGo9mtW7fS0tKiefHsUWueEgCi08ZFEtNCRaFlRdUctjsJGGZXMnl2dH3arktWHGJGiDkNqym+ZSFP3nUvjuN8a7xldS1r27YHQl/z+/3W3LlzefnllxOGYeC6rnTHNOpkBUSZRDHwOYpkxqY97tART3CopZWga5CPiWCQFEV7MukZ6jgupml6xl9//QJ+/vMHvJ9Nw/BA6HuSSV1Vj4/Ex92JbS9BFAubt/KGP03KNRhYEqc1VUxZ/77UfvUx83wlPFE2EhsXx3W/9XhLaxv//dZnLHnhVUwrSGX1eUyfPgmfaWCa1nET+IT2A4YyUNkMnzgJHv3TSqbNmscdC4TJUyZSs24tt730Am8SR6U68SnzSNmktq6Ry6dMZ2PNFM4Z7zBrSpZXfzuZGf80k87Mic9xJ7ahcYSY5WPexZfSp7Q3zd9AsqODgAj3zLuOAssPjuMx3JWu3L/zjluojNVgZwo51OZjwWVRFkzrx8Edb3LrTdd2qc3xpPsBIJrQZB2beKKTshhYluEl1zeth7ytmnePCAWxGFu31LF502qGnmuSCN3DPy98gsk3NfLaioP85Z2+1KyuIZXKEAoGjtuS4+aAV3FEG+fVHaIRxW/fB3+R6Mrh7TFzGHFxCYfD7Ni+hdodTSx9Fnqd+Saff9JKfo9imux8rpnTQEtTlLpd9YRCuhV0dwQ8Dit0AbVMk1g0ny0b9N+VV2UKC3p417qQGqQ6Oxk4cDCFpTGWrxyAe+BjtmzeyJIXXsFXfAVDzrcZNLAH/fv3oTOl9zbdG4Gu1mUYxHH4n88+5ctNW1m6OML9Lxxg5fsfgd+lTWzNdo/wrYfbGD5iKBeeew6/euBt5s7ux5QDCR7/5fWMr07g1LoMqxpLOBQgkUh2OwBDp4nrMxluhPjxxLPZpZVE8tn098386qILvMluuL8A1+/DEc0UvNS6897HmDOznuDWr/lsnW6zBwkE4ev4hbz0wmKvTxzpzN0JgKAyMCwfLxdX4jP8LOloYM+LGUZHi7m75yCcbNIjuOELETAgFo3oYY3RI4bwxbpPWLrsHXYdXEkgGGLI+Ct4ePH0b3kT8Pu7H0Bb1mV9axxbMliGwxhVzDklBknb5cu2tq4BRgRTJTjsgnkgycZte0gmE0TzIkydfi5nnz/W40g0L8zm7btJpdJEInkkOr2dZbeM04bSJR1uDofUsxXFPuo7bSx1ZLTu0uS4gpNbPs8wyGguZPxE8ktJxBPeNe3tgM8iHFDYThbbgbRt0Ls0j9r6/cQ703OU4hW9kzsWMMccAWWAuLhTLsnn8afKSdZnsMzcIKonUN2DTOhR5MNnqq5i5QrtLSnizSksfxTXFggowkUW++JpTNsiGPKj2m1CZYpbbzN594OuAnasU8XxplDadA36lQahRfBCQM5PxRaEDdZvT7K/qRMnaRPtFebcAVGMYT1gdxpCBvT18fSvG3n9wTQpU2jIa6bhnWEwLAxGi9aW6YrpsSE49gh0Ke1obrVxOxzswzaWT3l5ZZb6OLQ/w/UP1/Phyk5mUUYBFm+zH85Ks/i+vkyaGAWf4qFf7OH3DyZZG5nIjYkdTJjfZao0p2mPeyN0+/Fss455P5BT2ph1xVUBZRimrvMKYiadGZfxM2s5a08hn5QOZ1mynn1uJ3cFe3Noq+Kq2bWsencQf/nzYe55pJktJZPYQ4rl4b3s+FEVKqPJYWKa3quWfd+ueQoBHJFaIysZlZKgTh9NQKuPj0tmbeOMPRFWVIzklbY9TAgVeJT/UctWzjYK+JdQPyafv5M21+G/CoZSGYvy1M5/cOW8fHoW+0jtyRKMu5B0NYC6nOmnFEDX8AMdrd9kVXtdmmhQgWmwd0Ocpg0O78aqNGuZXdAPHIOFBzfiK4W6wjaqdoU508yjMhRmYY8KSKd4mkaurcxHWQqfHw7uSrN/fzZ3YiOnfhby6tkYnO2N2cYPNydR+ZaosMEHWztpaBIG5EW5e08tI+o+49EDO3ku0chv7urJUw/15YP0YdoMm0G+MJ1Okl0JG0pspo2KIAdszGJL3tvUya6m7M7z7ifrHkcnOGYAIij/BpXNOvLchu0pl3xDvwMh4tMFyGRZez3LBuyD82weCdUxf04xT73Sxg+v20ufkB/bcQkbJn9NtzOx9Qt69/czalw+qVYboqaz7R9pcVyeX/NL/Xrm2Gl8PNOokWtSH7z1xmHj8DdZRCkuv7CAfpUwr2MLD9xTzIaPJlBWaFFZESFuKzoOOazrTLDPzjIr0pN92SzfSJqbZxZAm4s/ZtJSn1ErXj+kfD4+1rw6yZOj/1e8OfS8qpI8YNUbT/QVkXHZXz9YKvnRUvnda6/K0EEFMn5cQDcIrzIOK/fJ3deVyjMPnCFjB0Zkbf750ouAXHR2nkj9KHHWVOlX7tk/PFKu73915sw+ekOgedBtYunKaZpcWZhnZuIHz8ouX9rHjViGrHrvc/n72i0yYOAoz/iyM3pKdT9EDldL6/rBUtkTKc235KqpUWnaVC3Zr4eLbB7uNK2vtqMh0w4EmHJkje4E4C2gByPgiflTYyIy3v7kzxUypAfy5LPPSUd7i0ydOlUW3niTLHnx93JpNTLtvIHSo6xafjo/TyQ9Vtx11WJ/USWyf6Q966J8DfgXelQ5HcZ7cv/9GNd+vyhqKjY+fnOpiEyy/7q8pxQWj5SLp1wpO+t2SU1Njdz5s4flh9c+KDfcvkjyC4fJ5ZcGJb13lHTq1Gk+K/vQwlIx4NO1z43xaZ2cRvGCUFTkH6Y756P/eoZIenR21iVRKe+JTL34XPnPR5+Rshgy4wd9ZMZlJbL8oUJp/6papHaEl/f/cUOJ9nxtWVlAvyDW6k77UasXbr+fKmD9T+YWy7Y1Va7IOGfJQ15ayB2zYyLZM0UacoY3j3L2fVXtzr40pq+v8fsZfLSu70K8sA8YECkFllQPCcoXKwaJyIRM3UeVUrOov8RXV4lsPNOV/SMzHy4dIAPL/dr4p6v6UHi0ju9SvLJndY3WN1jQcMvsItm/7UxH0mNdaR3tbP+00r3+6kJ9MLAHuC53r5bv3Pgj4uWwPrHPpcWikrAh991xhtx9W5kUhgzt9WcCASpyp/rfSc5zDOJFw+wycmLu3wlW6aOonOHf3nOq5H8BBnGZ5TgvDS8AAAAASUVORK5CYII=",
  "source": "https://www.uoguelph.ca/favicon.ico"
 }
};

;
/* _motion-sheet.js */
window.makeMotionSheet = function(ctx) {
  const clamp=x=>Math.max(0,Math.min(1,x));
  // Vertices share IDs so each carbon bond appears once.
  const atoms=[], bonds=[],cells=[],vertexKeys=new Map(), bondKeys=new Set();
  function atom(x,y){
    const key=Math.round(x*1000)+','+Math.round(y*1000);
    if(!vertexKeys.has(key)){vertexKeys.set(key,atoms.length);atoms.push({x,y});}
    return vertexKeys.get(key);
  }
  for(let col=-10;col<=10;col++)for(let row=-9;row<=9;row++){
    const x=1.5*col,y=Math.sqrt(3)*(row+col/2);
    if(Math.abs(x)>14||Math.abs(y)>4.3+.5*Math.cos(.52*x))continue;
    const ring=[];
    for(let k=0;k<6;k++){const a=Math.PI*k/3;ring.push(atom(x+Math.cos(a),y+Math.sin(a)));}
    for(let k=0;k<6;k++){
      const a=ring[k],b=ring[(k+1)%6],key=Math.min(a,b)+'/'+Math.max(a,b);
      if(!bondKeys.has(key)){bondKeys.add(key);bonds.push([a,b]);}
    }
    cells.push({x,y,ring});
  }
  const ramp=' .·:;=+xX%#';
  const colorArray=(a,b)=>Array.from({length:33},(_,i)=>'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*i/32)).join(',')+')');
  const silver=colorArray([53,54,55],[199,206,192]), brass=colorArray([75,55,54],[255,213,143]);

  // This interior atom and its three adjacent sites provide a shared camera target.
  const tracked=atoms.reduce((nearest,point,i)=>Math.hypot(point.x-4,point.y)<Math.hypot(atoms[nearest].x-4,atoms[nearest].y)?i:nearest,0);
  const next=bonds.filter(edge=>edge.includes(tracked)).map(([a,b])=>a===tracked?b:a);
  return function renderSheet({w,h,t,mobile,copyWeight},camera={}) {
    const {scale:cameraScale=1,x:moveX=0,y:moveY=0,anchorX=w*.5,anchorY=h*.5,alpha=1}=camera;
    function project(x,y) {
      const phase=t+.85, scrollPhase=0;
    const a=.44*x+.57*y-phase*1.12+scrollPhase*.52,b=.28*x-.72*y+phase*.49;
    const z=1.11*Math.sin(a)+.39*Math.cos(b)+.33*Math.sin(.34*x+.23*y-phase*.57);
    const dx=.4884*Math.cos(a)-.1092*Math.sin(b)+.1122*Math.cos(.34*x+.23*y-phase*.57);
    const dy=.6327*Math.cos(a)+.2808*Math.sin(b)+.0759*Math.cos(.34*x+.23*y-phase*.57);
    const shine=Math.pow(clamp((.81-.28*dx+.64*dy)/Math.hypot(1,dx,dy)),7);
    const broad=clamp(.48-.16*dx+.33*dy);
    const scale=Math.min(w/(w<580?15.5:24.5),h*.18);
    const sx=w*.51+x*scale+y*.18*scale;
    const sy=h*(w<580?.78:.66)-x*(w<580?.021:.022)*h+(.54*y-z*.71)*scale
        +Math.sin(.22*x-.17*y+phase*.23)*scale*.43-scrollPhase*8;

      return {sx:anchorX+(sx-anchorX)*cameraScale+moveX, sy:anchorY+(sy-anchorY)*cameraScale+moveY, shine,broad};
    }
    const at=i=>{const a=atoms[i],p=project(a.x,a.y);return {x:p.sx,y:p.sy};};
    const target={...at(tracked),neighbors:next.map(at)};
    if(alpha<=.001) return target;
    ctx.save();
    const positions=atoms.map(point=>project(point.x,point.y));
    ctx.lineCap='round';ctx.textAlign='center';ctx.textBaseline='middle';
    const small=mobile,baseFont=small?6.5:7.6;
    const readable=(x,y)=>alpha*(1-copyWeight*.77*(1-clamp(Math.max((x-w*.47)/68,(y-h*.47)/60))));
    function style(l,t){return (t>.23?brass:silver)[Math.round(clamp(l)*32)];}
    // Surface grain exists between the bonds and is strongest on a moving crest.
    ctx.font=baseFont+'px Consolas,monospace';
    for(const cell of cells){
      const p=project(cell.x,cell.y);if(p.sx<-50||p.sx>w+50||p.sy<-45||p.sy>h+45)continue;
      const corners=cell.ring.map(n=>positions[n]),ink=readable(p.sx,p.sy);
      ctx.globalAlpha=ink*(.04+p.shine*.17);ctx.fillStyle=style(.47+p.shine*.48,p.shine);
      ctx.beginPath();corners.forEach((v,i)=>i?ctx.lineTo(v.sx,v.sy):ctx.moveTo(v.sx,v.sy));ctx.closePath();ctx.fill();
      if(p.shine>.05){
        ctx.globalAlpha=ink*(.18+p.shine*.43);ctx.fillStyle=style(.53+p.shine*.45,p.shine);
        const char=p.shine>.62?':':'.';ctx.fillText(char,p.sx,p.sy);
        for(let i=0;i<6;i++){
          const v=corners[i];ctx.fillText(i%2?char:'.',p.sx*.46+v.sx*.54,p.sy*.46+v.sy*.54);
        }
      }
    }
    for(const [a,b] of bonds){
      const p=positions[a],q=positions[b],dx=q.sx-p.sx,dy=q.sy-p.sy;
      if(Math.max(p.sx,q.sx)<-3||Math.min(p.sx,q.sx)>w+3||Math.max(p.sy,q.sy)<-3||Math.min(p.sy,q.sy)>h+3)continue;
      const spec=(p.shine+q.shine)*.5,diff=(p.broad+q.broad)*.5,ink=readable((p.sx+q.sx)/2,(p.sy+q.sy)/2);
      const lit=clamp(.17+.46*diff+.61*spec),color=style(lit,spec);
      ctx.strokeStyle=color;ctx.globalAlpha=ink*(.28+.45*diff);ctx.lineWidth=.78+2.65*spec;
      ctx.beginPath();ctx.moveTo(p.sx,p.sy);ctx.lineTo(q.sx,q.sy);ctx.stroke();
      ctx.fillStyle=color;ctx.globalAlpha=ink*(.74+.24*spec);
      const n=Math.max(2,Math.ceil(Math.hypot(dx,dy)/(small?3.55:4.15)));const mark=ramp[1+Math.floor(lit*(ramp.length-2))];
      for(let k=1;k<n;k++){const f=k/n;ctx.fillText(k%3===0&&spec>.3?'+':mark,p.sx+f*dx,p.sy+f*dy);}
    }
    for(const p of positions){
      if(p.sx<0||p.sx>w||p.sy<0||p.sy>h)continue;
      ctx.globalAlpha=readable(p.sx,p.sy)*(.7+.28*p.shine);ctx.fillStyle=style(.35+.4*p.broad+.43*p.shine,p.shine);
      ctx.fillText(p.shine>.42?'#':'o',p.sx,p.sy);
    }

    ctx.restore();
    return target;
  }
};

;
/* _scroll-figure.js */
// Both comparisons use the figure's position in the portfolio's own scroller.
// No wheel interception: touch, keyboard, anchor jumps and reverse scroll
// produce the same state at the same position.
window.followFigureScroll = function (reader, subject, update) {
  let pending = 0;
  let previous = -1;
  const loadingFrame = subject.closest('.load-study');
  function measure() {
    pending = 0;
    const view = reader.getBoundingClientRect();
    const box = subject.getBoundingClientRect();
    if (!box.height || !view.height) return;
    const center = box.top + box.height / 2 - view.top;
    // The doctoral frame enters with the shorter hero on tall screens.
    const besideSummary = reader.clientWidth >= 600;
    const height = subject.closest('#queens-phd') && (!loadingFrame || besideSummary)
      ? Math.min(view.height, Math.max(565, reader.clientWidth * .91))
      : view.height;
    // Stacked phone figures enter from the bottom of the actual viewport.
    // In the two-column layout their entrance follows the shorter hero runway.
    const start = loadingFrame ? height - box.height * .25 : .86 * height;
    const end = loadingFrame ? Math.max(height * .28, box.height * .5 + 40) : .28 * height;
    const t = Math.max(0, Math.min(1, (start - center) / Math.max(1, start - end)));
    const fraction = t * t * (3 - 2 * t);
    if (previous === fraction) return;
    previous = fraction;
    update(fraction);
  }
  function schedule() {
    if (!pending) pending = requestAnimationFrame(measure);
  }
  reader.addEventListener('scroll', schedule, {passive:true});
  const sizes = new ResizeObserver(schedule);
  for (const el of [reader,subject,reader.querySelector('.jobs')]) sizes.observe(el);
  schedule();
};

;
/* _pore-study.js */
// Figure 7 of the Karnik placement report: the isolated aperture near (388,218)
// in the 680×510 SEM before loading. The reticle follows that image coordinate.
(() => {
  const src = 'media/mit-membrane-sem.webp';
  const pore = {x:387.5, y:218.4, rx:8.6, ry:9.9};
  const mix = (a,b,f) => a+(b-a)*f;
  function ease(a,b,x) { const f=Math.max(0,Math.min(1,(x-a)/(b-a)));return f*f*(3-2*f); }
  const turn = Math.PI*2;

  // Sample a connected material-space honeycomb. Shared vertices stay attached
  // when the load changes, and the boundary condition fixes the rim at z=0.
  const vertices=[], bonds=[], vertexMap=new Map(), edges=new Set();
  const spacing=.112;
  function vertex(x,y) {
    const key=Math.round(x*10000)+','+Math.round(y*10000);
    if(!vertexMap.has(key)){vertexMap.set(key,vertices.length);vertices.push([x,y]);}
    return vertexMap.get(key);
  }
  for(let col=-7;col<=7;col++)for(let row=-10;row<=10;row++){
    const x=1.5*col*spacing,y=Math.sqrt(3)*(row+col*.5)*spacing;
    if(Math.hypot(x,y)>1.13)continue;
    const ids=Array.from({length:6},(_,n)=>vertex(x+spacing*Math.cos(n*turn/6),y+spacing*Math.sin(n*turn/6)));
    for(let i=0;i<6;i++){
      const a=ids[i],b=ids[(i+1)%6],key=Math.min(a,b)+','+Math.max(a,b);
      if(!edges.has(key)){edges.add(key);bonds.push([a,b]);}
    }
  }
  const ramp=['#636762','#778278','#8d9a8b','#b0b9a6','#d3ceb0','#e7c595','#f9d5a2'];
  function membrane(g,x,y,r,ky,strength,t,tilt,inspection=false,appliedLoad) {
    if(strength<.001)return;
    const load=appliedLoad ?? (inspection?.70+.26*Math.sin(t*.90):.68+.24*Math.sin(t*.88));
    const amplitude=((inspection?.59:.49)+.11*load)*tilt;
    function point(u,v){
      const radial=Math.max(0,1-u*u-v*v),wave=.027*Math.sin(4.8*u-2.4*v-t*1.12);
      const height=radial*(amplitude+wave)*load;
      return [x+r*u,y+r*(ky*v-height),height];
    }
    g.save();g.globalAlpha=strength;
    g.fillStyle='#262524';g.beginPath();g.ellipse(x,y,r,r*ky,0,0,turn);g.fill();
    const pts=vertices.map(([u,v])=>point(u,v));
    g.save();
    // An oblique view can project the raised membrane just above the rear rim.
    // Clip using the disc in material space below, rather than a flat screen mask.
    g.lineCap='round';g.textAlign='center';g.textBaseline='middle';g.font=Math.max(4.5,Math.min(6.8,r*.080))+'px Consolas,monospace';
    for(const [a,b] of bonds){
      const A=vertices[a],B=vertices[b],p0=pts[a],p1=pts[b];
      const da=A[0]*A[0]+A[1]*A[1],db=B[0]*B[0]+B[1]*B[1];
      if(da>1&&db>1)continue;
      let q0=p0,q1=p1;
      if(da>1||db>1){
        const ux=B[0]-A[0],vy=B[1]-A[1],d=ux*ux+vy*vy,b2=A[0]*ux+A[1]*vy;
        const disc=b2*b2+d*(1-da);
        if(disc<0)continue;
        const k=(-b2+(da>1?-1:1)*Math.sqrt(disc))/d;
        const q=point(A[0]+k*ux,A[1]+k*vy);
        if(da>1)q0=q;else q1=q;
      }
      const du=2*amplitude*load*A[0],dv=2*amplitude*load*A[1];
      const reflection=Math.pow(Math.max(0,(.90+.31*du-.31*dv)/Math.hypot(1,du,dv)),8);
      const l=Math.max(0,Math.min(1,.34+.29*(A[0]*.72-A[1]*.7)+.73*reflection+.08*Math.sin(t*.36+2.3*A[0]-1.7*A[1])));
      g.strokeStyle=g.fillStyle=ramp[Math.round(l*6)];
      g.lineWidth=.55+l*.65;g.globalAlpha=strength*(.26+.49*l);
      g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke();
      g.globalAlpha=strength*(.68+.30*l);
      const count=Math.min(14,Math.max(1,Math.floor(Math.hypot(q1[0]-q0[0],q1[1]-q0[1])/3.3)));
      for(let i=1;i<=count;i++){const f=i/(count+1);g.fillText(l>.74?'+':l>.48?':':'·',mix(q0[0],q1[0],f),mix(q0[1],q1[1],f));}
    }
    g.restore();
    // The translated lower lip gives the photographed pore wall visible depth.
    const depth=r*.10*tilt;
    for(let i=0;i<4;i++){
      g.globalAlpha=strength*(i===0?.97:.56-i*.08);
      g.strokeStyle=i===0?'#d6b788':'#776b56';g.lineWidth=i===0?1.35:.9;
      g.beginPath();g.ellipse(x,y+depth*i/3,r,r*ky,0,0,i?Math.PI:turn);g.stroke();
    }
    g.restore();
  }
  function mount(container,schematicOnly=false,inspection=false) {
    const pressPore=!!container.closest('[data-workroom-focus]');
    let scrollLoad=0;
    const canvas=document.createElement('canvas');
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',schematicOnly
      ? 'Pressure deflects a graphene membrane across a circular pore. Its honeycomb bows out while its rim stays fixed. Schematic.'
      : 'Original electron micrograph before pressure testing. One selected aperture expands into a schematic of graphene deflecting under pressure.');
    Object.assign(canvas.style,{display:'block',width:'100%',height:'auto',aspectRatio:schematicOnly?'8 / 5':'4 / 3',maxWidth:'100%'});
    container.append(canvas);
    const g=canvas.getContext('2d');
    const image=!schematicOnly||inspection?new Image():null;
    let progress=schematicOnly?1:0,seconds=0,paintedWidth=0,paintedProgress=-1,paintedTime=-1,paintedRatio=0;
    function draw() {
      const fullModel=schematicOnly && (!inspection || progress===1);
      const w=canvas.clientWidth;if(!w||(!fullModel && !image?.naturalWidth))return;
      const h=w*(schematicOnly?5/8:.75),dpr=Math.min(1.7,devicePixelRatio||1);
      if(w===paintedWidth&&dpr===paintedRatio&&progress===paintedProgress&&(seconds===paintedTime||progress<=.44))return;
      paintedWidth=w;paintedRatio=dpr;paintedProgress=progress;paintedTime=seconds;
      if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
      g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
      if (fullModel) {
        const load=pressPore ? scrollLoad : undefined;
        membrane(g,w*.5,h*.56,w*.427,.50,1,seconds,1,inspection||pressPore,load);
        return;
      }
      const p=progress,s0=inspection?Math.min(w/680,h/510):w/680;
      const travel=ease(.22,.78,p),model=ease(.44,.81,p),tilt=ease(.52,.94,p);
      const baseScale=s0*(1+.14*travel),ox=(w-680*s0)/2-(baseScale-s0)*pore.x-w*.34*travel,oy=(h-510*s0)/2-(baseScale-s0)*pore.y+h*.03*travel;
      const px=ox+pore.x*baseScale,py=oy+pore.y*baseScale;
      g.save();
      g.globalAlpha=1-(inspection?1:.85)*ease(.24,.92,p);
      g.drawImage(image,ox,oy,680*baseScale,510*baseScale);g.restore();
      const lowR=pore.rx*baseScale,ky0=pore.ry/pore.rx;
      const lx=mix(px,(inspection?.5:.632)*w,travel),ly=mix(py,(inspection?.56:.465)*h,travel);
      const r=mix(lowR,(inspection?.427:.31)*w,ease(.18,.83,p)),ky=mix(ky0,inspection?.5:.59,tilt);
      const onset=inspection?1:ease(.015,.16,p);
      if(onset<.001)return;
      // Keep a small registration ring on the source even as the inset moves.
      g.save();g.strokeStyle='#f6c18e';g.lineWidth=1.25;
      const registration=inspection?1-ease(.72,.93,p):1;
      g.globalAlpha=registration*onset*(1-.52*ease(.84,1,p));
      g.beginPath();g.ellipse(px,py,lowR+1,lowR*ky0+1,0,0,turn);g.stroke();
      if(travel>.04){
        const a=Math.atan2(ly-py,lx-px);
        const startX=px+Math.cos(a)*(lowR+2),startY=py+Math.sin(a)*(lowR+2);
        // The aperture and expanding inset overlap at first; the leader emerges
        // naturally once their boundaries separate.
        if(Math.hypot(lx-px,ly-py)>r+lowR+2){
          g.globalAlpha=registration*travel*.72;g.lineWidth=.8;
          g.beginPath();g.moveTo(startX,startY);g.lineTo(lx-Math.cos(a)*r,ly-Math.sin(a)*r*ky);g.stroke();
        }
      }
      g.restore();
      // Source ellipse and lens ellipse use identical normalized coordinates.
      // Their photographed and schematic rims coincide throughout the handoff.
      const patchOpacity=onset*(1-model);
      if(patchOpacity>.001){
        g.save();g.globalAlpha=patchOpacity;
        g.beginPath();g.ellipse(lx,ly,r*1.07,r*ky*1.07,0,0,turn);g.clip();
        const sx=r/pore.rx,sy=r*ky/pore.ry;
        g.drawImage(image,lx-sx*pore.x,ly-sy*pore.y,680*sx,510*sy);g.restore();
      }
      membrane(g,lx,ly,r,ky,model,seconds,tilt,inspection);
      g.save();g.globalAlpha=onset*(1-model)*.86;g.strokeStyle='#d9b88d';g.lineWidth=1.1;
      g.beginPath();g.ellipse(lx,ly,r*1.07,r*ky*1.07,0,0,turn);g.stroke();g.restore();
    }
    function update(p,t){
      if(!inspection)progress=schematicOnly?1:Math.max(0,Math.min(1,Number(p)||0));
      seconds=Number(t)||0;
      draw();
    }
    if(inspection)container.addEventListener('pore-inspection',event=>{
      progress=Math.max(0,Math.min(1,event.detail));
      draw();
    });
    if(pressPore)container.addEventListener('pore-load',event=>{
      scrollLoad=event.detail;
      // Mesh, shading and silhouette retrace together on reverse scroll.
      seconds=scrollLoad*2;
      draw();
    });
    if(image){image.addEventListener('load',draw);image.src=src;}
    if(schematicOnly)update(1,0);
    if(typeof ResizeObserver==='function')new ResizeObserver(draw).observe(canvas);
    return update;
  }
  window.poreStudy={mount};
})();

;
/* _linked-roles.js */
(() => {
  const projectLinks = {
    'waterloo-basc': ['/mems', 'Actuator fabrication and testing'],
    'harvard-wyss': ['https://github.com/chrisw7/lgm-daq', 'Membrane acquisition software'],
    'mcmaster-cpr': ['/cpr', 'CPR feedback prototype'],
    'mit-karnik': ['/graphene', 'Membrane instrumentation'],
    'mcmaster-ecg': ['/ecg', 'Electrode prototypes']
  };
  const archive = {
    'waterloo-basc': ['media/motion-waterloo.webp', 'Wafer patterned during the Waterloo MEMS fabrication lab.', 'Patterned actuator wafer'],
    'harvard-wyss': ['media/wyss-filtration-rig.webp', 'Filtration apparatus with a pump, membrane cell and collection balance.', 'Liquid-gated membrane filtration rig']
  };

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function picture(src, alt) {
    const image = new Image();
    image.alt = alt;
    image.src = src;
    return image;
  }
  function link(href, label) {
    const a = element('a', 'record-link', label + ' ↗');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }
  function detail(career) {
    const block = element('div', 'entry');
    const org = element('h3', 'org');
    const mark = window.institutionMarks[career.id.split('-')[0]];
    if (mark) org.append(picture(mark.src, ''));
    org.append(document.createTextNode(career.org));
    block.append(element('p', 'date', career.dates), org, element('p', 'role', career.role));
    let summary = career.summary;
    if (career.id === 'queens-phd') {
      summary = 'I fabricated graphene transistors on flexible parylene islands and measured how they conducted as the surrounding frame stretched.';
    } else if (career.id === 'waterloo-basc') {
      summary = 'We designed, fabricated and tested MEMS actuators in the student cleanroom. For my capstone, our team built a pulse sensor from a graphene–polymer composite.';
    }
    if (summary) block.append(element('p', 'summary', summary));
    const project = projectLinks[career.id];
    if (project) block.append(link(...project));
    return block;
  }
  window.buildLinkedRoles = function (container) {
    const study = container.closest('[data-history-study]')?.dataset.historyStudy;
    const pressPore = !!container.closest('[data-workroom-focus]');
    const inspectPore = !pressPore && (study==='workroom' || study==='contact-sheet');
    const standalonePore = pressPore || inspectPore || study==='undertone' || study==='reading-room';
    const entries = [];
    let thumbnail, channelMark, sequence, pin, poreBay, poreLabel;
    for (const career of window.careerHistory) {
      const row = element('article', 'job');
      row.id = career.id;
      row.append(detail(career));
      if (career.id === 'queens-phd') {
        row.classList.add('first', 'current');
        const figure = element('figure', 'device-thumb');
        thumbnail = element('div', 'thumb-mount');
        const photo = picture('media/doctoral-device.webp', 'Released graphene transistor on a parylene-C island, held in tweezers. The marked channel lies between the inner contact tips.');
        Object.assign(photo.style, { display:'block', width:'100%', height:'auto' });
        channelMark = element('span', 'channel-mark');
        channelMark.setAttribute('aria-hidden', 'true');
        // The uncropped 670 × 553 thesis image has its channel between
        // x=354…374 and y=291…328, inside the dark source/drain tips.
        Object.assign(thumbnail.style, { position:'relative' });
        Object.assign(channelMark.style, {
          position:'absolute', left:'52.84%', top:'52.62%', width:'3.14%', height:'6.70%',
          boxSizing:'border-box', border:'1px solid #ffe1a0', boxShadow:'0 0 0 1px #493522',
          pointerEvents:'none'
        });
        thumbnail.append(photo, channelMark);
        figure.append(thumbnail, element('figcaption', '', 'Released graphene transistor · channel marked'));
        const bay = element('div', 'analysis-bay');
        bay.setAttribute('aria-hidden','true');
        row.append(figure, bay);
      } else if (career.id === 'mit-karnik') {
        row.classList.add('pore-row');
        sequence = element('div', 'pore-track');
        pin = element('figure', 'pore-sticky');
        poreBay = element('div', 'pore-media');
        const caption = element('figcaption');
        poreLabel = element('span', 'pore-label', standalonePore ?
          'Graphene spanning a 400 nm pore under pressure · schematic' : 'Graphene-covered membrane before testing');
        caption.append(poreLabel);
        pin.append(poreBay, caption, link('https://drive.google.com/file/d/1z-exmXpsXBgWXGzG2eFWdYn6lYXNllPZ/view',
          standalonePore ? 'Micrograph in my report · Fig. 7' : 'Engineering report · Fig. 7'));
        sequence.append(pin);
        row.append(sequence);
      } else if (archive[career.id]) {
        const [src, alt, caption] = archive[career.id];
        const figure = element('figure', 'archive');
        figure.append(picture(src, alt), element('figcaption', '', caption));
        row.append(figure);
      } else {
        row.classList.add('compact');
      }
      container.append(row);
      entries.push(row);
    }

    const paintPore = window.poreStudy.mount(poreBay,standalonePore,inspectPore);
    const followPoreInView = !!container.closest('[data-stress-study]');
    let lastCaption = '', lastScroll = NaN, lastHeight = 0, lastWidth = 0, visible = false, progress = 0;
    function tick(t, viewport, scrollChanged) {
      if (pressPore) return; // The linked article drives this figure from scroll.
      const height = viewport.clientHeight;
      const width = viewport.clientWidth;
      const scroll = viewport.scrollTop;
      if (scrollChanged || scroll !== lastScroll || height !== lastHeight || width !== lastWidth) {
        lastScroll = scroll;
        lastHeight = height;
        lastWidth = width;
        const top = viewport.getBoundingClientRect().top;
        const track = sequence.getBoundingClientRect();
        const media = poreBay.getBoundingClientRect();
        visible = media.bottom > top && media.top < top + height;
        if (visible && !standalonePore) {
          const dwell = Math.max(height * .29, track.height - pin.offsetHeight);
          // In the press studies the figure stays in normal flow. Start at
          // the photographed pore and finish the zoom while the entire
          // membrane is still in reading position beside the MIT entry.
          const centre = media.top - top + media.height / 2;
          const position = followPoreInView
            ? (height * .78 - centre) / (height * .36)
            : (height * .32 - (track.top - top)) / dwell;
          const fraction = Math.min(1, Math.max(0, position));
          progress = fraction * fraction * (3 - 2 * fraction);
          const caption = progress < .25 ? 'Graphene-covered membrane · 400 nm pores' :
            progress < .6 ? 'Selected aperture · electron micrograph' : 'Graphene spanning one pore · pressure schematic';
          if (caption !== lastCaption) {
            poreLabel.textContent = caption;
            lastCaption = caption;
          }
        }
      }
      if (visible) paintPore(progress, t);
    }
    return { first:entries[0], entries, thumbnail, channelMark, tick };
  };
})();

;
/* _role-highlights.js */
(() => {
  const projects = [
    {
      id: 'actuators', label: 'MEMS actuators',
      text: 'Our group designed electrostatic and electrothermal actuators, fabricated them in the student cleanroom and compared their motion with our simulations.',
      report: 'https://drive.google.com/file/d/1trSlCzs4N6U5Git5GH5y-ioEEWotoaBc/view',
      photo: 'media/motion-waterloo.webp', alt: 'Patterned and etched wafer with repeated MEMS device layouts.',
      caption: 'Actuator wafer after patterning and etching'
    },
    {
      id: 'pulse', label: 'Silly Putty capstone',
      text: 'I led the capstone team that made a pulse sensor from graphene-infused Silly Putty. We measured how the putty’s electrical resistance changed under pressure.',
      report: 'https://drive.google.com/file/d/1_ASe1-VFHos_GEW2bCAP4BygaYnB7fmK/view',
      photo: 'media/waterloo-putty.webp', alt: 'Two gloved hands stretch a dark strip of the graphene and Silly Putty composite.',
      caption: 'Graphene-infused Silly Putty from our capstone'
    },
    {
      id: 'capacitors', label: 'Capacitors',
      text: 'I fabricated a 5 × 5 array of thin-film capacitors and used current–voltage and capacitance–voltage measurements to investigate why devices of the same size behaved differently.',
      report: 'https://drive.google.com/file/d/1dLPsEwxrJ83Iu4ofvs-TpWYAwjS6XhxA/view',
      photo: 'media/mis.png', alt: 'A wafer patterned for the thin-film capacitor fabrication lab.',
      caption: 'Thin-film capacitor fabrication lab'
    }
  ];

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function addDoctoralNotes(row) {
    const notes = node('aside', 'doctoral-notes');
    notes.id = 'doctoral-teaching-and-service';
    notes.setAttribute('aria-label', 'Teaching and shared facilities during my doctorate at Queen’s');
    const list = node('dl');
    for (const [label, text] of [
      ['Teaching', 'I gave guest lectures on microfabrication and sensor fabrication.'],
      ['Technical Advisory Committee', 'I served on Nanofabrication Kingston’s committee and helped students from several labs develop cleanroom processes.']
    ]) {
      const point = node('div');
      point.append(node('dt', '', label), node('dd', '', text));
      list.append(point);
    }
    notes.append(list);
    row.after(notes);
    row.setAttribute('aria-details', notes.id);
  }

  function addProjectTabs(row) {
    const stories = window.portfolioLineage ? window.portfolioLineage.waterlooProjects(projects) : projects;
    const entry = row.querySelector('.entry'), figure = row.querySelector('.archive');
    const image = figure.querySelector('img'), caption = figure.querySelector('figcaption');
    row.classList.add('waterloo-projects');
    entry.querySelector('.summary').remove();
    entry.querySelector('.record-link').remove();

    const tablist = node('div', 'project-tabs'), panels = node('div', 'project-stories');
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', 'Waterloo engineering projects');
    entry.append(tablist, panels);
    const tabs = stories.map((project, index) => {
      const tab = node('button', '', project.label);
      tab.type = 'button';
      tab.id = 'waterloo-tab-' + project.id;
      tab.setAttribute('role', 'tab');
      const panel = node('div', 'project-story');
      panel.id = 'waterloo-story-' + project.id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      tab.setAttribute('aria-controls', panel.id);
      panel.append(node('p', 'summary', project.text));
      for (const [label, href] of project.links || [['Read the report', project.report]]) {
        const report = node('a', 'record-link', label + ' ↗');
        report.setAttribute('aria-label', project.label + ' · ' + label + ' (opens in a new tab)');
        report.href = href;
        report.rel = 'noopener';
        report.target = '_blank';
        panel.append(report);
      }
      tablist.append(tab);
      panels.append(panel);
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        const last = stories.length - 1;
        const keys = { ArrowLeft: (index + last) % stories.length,
          ArrowRight: (index + 1) % stories.length, Home: 0, End: last };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        const target = keys[event.key];
        select(target);
        tabs[target].tab.focus({preventScroll:true});
      });
      return {tab, panel};
    });

    function select(index) {
      tabs.forEach(({tab, panel}, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panel.setAttribute('aria-hidden', String(!active));
        panel.inert = !active;
      });
      const project = stories[index];
      const evidence = window.waterlooPhotoFor?.(row, project.id) || project;
      image.src = evidence.photo;
      image.alt = evidence.alt;
      caption.textContent = evidence.caption;
    }
    select(0);
  }

  window.addRoleHighlights = function(timeline) {
    addDoctoralNotes(timeline.first);
    if (!timeline.first.closest('[data-coop-edition]')) {
      addProjectTabs(timeline.entries.find(row => row.id === 'waterloo-basc'));
    }
  };
})();

;
/* _scroll-history.js */
(() => {
  const shell = (tag, name) => Object.assign(document.createElement(tag), {className: name});

  function courseList(reader) {
    const notes = reader.querySelector('.doctoral-notes');
    const [teaching, service] = notes.querySelectorAll('dl > div');
    teaching.querySelector('dt').textContent = 'Guest lectures';
    teaching.querySelector('dd').textContent = 'Micro/nanofabrication [PHYS 872] · Sensor fabrication [ELEC 345]';
    const assistant = teaching.cloneNode(true);
    assistant.querySelector('dt').textContent = 'Teaching assistant';
    assistant.querySelector('dd').textContent = 'Information structures [ELEC 278] · Data structures & algorithms [MREN 178] · Sensors & actuators [ELEC 344]';
    teaching.after(assistant);
    service.querySelector('dt').textContent = 'Service';
    service.querySelector('dd').textContent = 'Technical Advisory Committee, Nanofabrication Kingston';
  }

  function schoolLabels(timeline, reader) {
    const head = reader.querySelector('.history-head');
    const jump = head.querySelector('a');
    const footer = reader.querySelector('.footer');
    let previous;
    const schools = timeline.entries.map(row => {
      const title = row.querySelector('.org');
      const school = row.id.split('-')[0];
      const name = title.textContent.split(' · ')[0];
      const icon = title.querySelector('img');
      const mark = shell('span', 'school-mark');
      mark.dataset.school = school;
      if (icon) {
        icon.replaceWith(mark);
        mark.append(icon);
      }
      return {title, mark, name: school === 'mit' ? 'MIT' : name};
    });
    if (window.portfolioLineage) return window.portfolioLineage.schoolTrail(timeline, reader, schools);
    const current = shell('span', 'school-current');
    current.setAttribute('aria-hidden', 'true');
    current.hidden = true;
    head.append(current);

    return bottom => {
      let last;
      // Replace the full heading with its small mark only as the actual
      // heading passes beneath the rail. This also works when scrolling back.
      for (const school of schools) {
        if (school.title.getBoundingClientRect().bottom > bottom + 1) break;
        last = school;
      }
      // Short final entries can fit together in the viewport. Reaching the
      // footer completes the final role even if its heading never hit the rail.
      if (footer.getBoundingClientRect().top < reader.getBoundingClientRect().bottom - 6)
        last = schools[schools.length - 1];
      if (last === previous) return;
      previous = last;
      current.hidden = !last;
      jump.hidden = !!last;
      if (last) current.replaceChildren(last.mark.cloneNode(true), document.createTextNode(last.name));
    };
  }

  function projectScroll(row, reader) {
    const panel = shell('div', 'waterloo-spread');
    panel.append(...row.children);
    row.append(panel);
    const list = panel.querySelector('[role=tablist]');
    const first = panel.querySelector('#waterloo-tab-pulse');
    const tabs = [first, ...Array.from(list.querySelectorAll('[role=tab]')).filter(tab => tab !== first)];
    const labStudy = !!row.closest('[data-lab-study]');
    const channelStudy = !!row.closest('[data-channel-study]');
    const reserveShellTravel = channelStudy && !row.closest('[data-timeline-edition]');
    let labRunway, followingRoles;
    if(row.closest('[data-orbital-study]')){
      // Keep subsequent real roles visible beneath a short pinned lab panel.
      // Its scroll allowance belongs at the end of this sticky group.
      labRunway=shell('div','lab-runway');
      followingRoles=shell('div','lab-following');
      row.before(labRunway);
      while(labRunway.nextElementSibling)followingRoles.append(labRunway.nextElementSibling);
      labRunway.append(followingRoles);
    }
    list.replaceChildren(...tabs);
    let lastBucket = 0, advancing = false;
    const choose = index => {
      if (tabs[index].getAttribute('aria-selected') === 'true') return;
      advancing = true;
      tabs[index].click();
      advancing = false;
    };
    choose(0);

    // Keep manual exploration available. A click during the pinned portion
    // aligns scroll to that story, so the next wheel/touch continues from it.
    let travel = 0, start = 0, shellTravel = 0;
    // A single continuous Waterloo scroll, including two pieces of evidence
    // under Cleanroom labs. Direct selections land on settled views.
    const labsBegin = .28;
    const goToLab = index => { reader.scrollTop = start + shellTravel + travel * (index === 0 ? .62 : .92); };
    const updateLab = labStudy ? window.addLabEvidence(reader, goToLab) : null;
    list.addEventListener('click', event => {
      const index = tabs.indexOf(event.target.closest('[role=tab]'));
      if (advancing || index < 0 || travel < 1) return;
      if(labStudy){
        lastBucket=index;
        if(index===0)reader.scrollTop=start+shellTravel+travel*.13;
        else goToLab(0);
        return;
      }
      const offset = reader.scrollTop - start;
      if (offset >= -1 && offset <= travel + 1) {
        lastBucket = index;
        reader.scrollTop = start + ((index + .5) / tabs.length) * travel;
      }
    });
    list.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const n = tabs.length;
      const keys = {ArrowLeft: (index+n-1)%n, ArrowRight: (index+1)%n, Home: 0, End: n-1};
      if (!Object.hasOwn(keys,event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      const tab = tabs[keys[event.key]];
      tab.click();
      tab.focus({preventScroll:true});
    }, true);

    return (readerTop, headHeight) => {
      const pinTop = Math.min(headHeight, reader.clientHeight - panel.offsetHeight);
      (followingRoles||panel).style.top = pinTop+'px';
      const rect = (labRunway||row).getBoundingClientRect();
      start = reader.scrollTop + rect.top - readerTop - pinTop;
      travel = Math.max(1, labRunway ? labRunway.offsetHeight-followingRoles.offsetHeight : row.clientHeight-panel.offsetHeight);
      shellTravel=reserveShellTravel ? Math.min(330,Math.max(210,reader.clientHeight*.37)) : 0;
      travel=Math.max(1,travel-shellTravel);
      const pinned = (reader.scrollTop - start - shellTravel) / travel;
      const crossed = labStudy ? Number(pinned>=labsBegin) : Math.floor(pinned*tabs.length);
      const bucket = Math.max(0, Math.min(tabs.length - 1, crossed));
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        choose(bucket);
      }
      if(updateLab){
        const unit=n=>Math.max(0,Math.min(1,n));
        const labProgress=unit((pinned-.68)/.16);
        updateLab(labProgress);
        return {waferProgress:unit((pinned-labsBegin)/.30),labProgress,pinStart:start,shellTravel};
      }
    };
  }

  window.addScrollHistory = function(timeline, reader) {
    reader.classList.add('scroll-history');
    if (window.portfolioLineage) window.portfolioLineage.compactTeaching(reader);
    else courseList(reader);
    const updateSchool = schoolLabels(timeline, reader);
    const updateProject = reader.closest('[data-coop-edition]') ? null :
      projectScroll(reader.querySelector('#waterloo-basc'), reader);
    const head = reader.querySelector('.history-head');
    return () => {
      const top = reader.getBoundingClientRect().top;
      const labMotion=updateProject?.(top, head.offsetHeight);
      updateSchool(top + head.offsetHeight);
      return labMotion;
    };
  };
})();

;
/* _lineage.js */
(() => {
  function waterlooProjects(projects) {
    const actuators = projects.find(p => p.id === 'actuators');
    const capacitors = projects.find(p => p.id === 'capacitors');
    return [
      projects.find(p => p.id === 'pulse'),
      {
        ...actuators, id:'cleanroom', label:'Cleanroom labs',
        text:'I compared electrical measurements across a 5 × 5 capacitor array. In a later lab, our team fabricated MEMS actuators and compared their motion with our simulations.',
        links:[['Actuator report',actuators.report],['Capacitor report',capacitors.report]]
      }
    ];
  }

  function compactTeaching(reader) {
    reader.classList.add('has-lineage');
    const notes = reader.querySelector('.doctoral-notes');
    const groups = [
      ['Lectures', 'Guest lectures', [
        ['PHYS 872', 'Micro/nanofabrication'], ['ELEC 345', 'Sensor fabrication technologies']
      ]],
      ['TA', 'Teaching assistant', [
        ['ELEC 278', 'Fundamentals of information structures'], ['MREN 178', 'Data structures and algorithms'], ['ELEC 344', 'Sensors and actuators']
      ]]
    ];
    notes.replaceChildren();
    for (const [label, role, courses] of groups) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      const name = document.createElement('strong');
      name.textContent = label;
      const codes = document.createElement('span');
      codes.className = 'course-codes';
      codes.textContent = courses.map(([code]) => '[' + code + ']').join(' ');
      summary.append(name, codes);
      summary.setAttribute('aria-label',role + ', ' + courses.map(([code])=>code).join(', ') + '. Course titles');
      const list = document.createElement('ul');
      for (const [code,title] of courses) {
        const item = document.createElement('li');
        item.textContent = title + ' [' + code + ']';
        list.append(item);
      }
      details.append(summary,list);
      notes.append(details);
    }
    const service = document.createElement('p');
    const name = document.createElement('strong');
    name.textContent = 'Service';
    const text = document.createElement('span');
    text.textContent = 'Technical Advisory Committee, Nanofabrication Kingston';
    service.append(name,text);
    notes.append(service);
  }

  function schoolTrail(timeline, reader, schools) {
    const head = reader.querySelector('.history-head');
    const history = head.closest('.history');
    const jump = head.querySelector('a');
    const trail = document.createElement('ol');
    trail.className = 'school-trail';
    trail.setAttribute('aria-label','Institutions visited in the timeline');
    trail.hidden = true;
    head.append(trail);
    const groups = [];
    schools.forEach((school,i) => {
      const entry = timeline.entries[i];
      const role = entry.querySelector('.role').textContent;
      const same = groups[groups.length-1];
      // A degree promotion at Queen's has one shield. Returning to McMaster
      // after another institution is a separate placement in the sequence.
      if (same && same.name === school.name) {
        same.roles.push(role);
        return;
      }
      const item = document.createElement('li');
      item.hidden = true;
      const mark = school.mark.cloneNode(true);
      const text = document.createElement('span');
      text.className = 'lineage-sr';
      item.append(mark,text);
      trail.append(item);
      groups.push({name:school.name, start:i, roles:[role], item, text});
    });
    let previous = -2;
    return boundary => {
      let active = -1;
      const rootTop = boundary - head.offsetHeight;
      if (history.getBoundingClientRect().top <= rootTop + 1 && history.getBoundingClientRect().bottom > boundary) {
        const activeRow = timeline.entries.findIndex(row => row.classList.contains('current'));
        active = Math.max(0, activeRow);
      }
      if (active === previous) return;
      previous = active;
      trail.hidden = active < 0;
      jump.hidden = active >= 0;
      for (const [i, group] of groups.entries()) {
        const seen = active >= group.start;
        const current = seen && (!groups[i+1] || active < groups[i+1].start);
        group.item.hidden = !seen;
        if (current) group.item.setAttribute('aria-current','step');
        else group.item.removeAttribute('aria-current');
        const visitedRoles = group.roles.slice(0, Math.max(0,active-group.start+1));
        group.item.classList.toggle('two-periods',visitedRoles.length>1);
        const label = [group.name,...visitedRoles].join(' · ');
        group.text.textContent = label;
        group.item.title = label;
      }
    };
  }
  window.portfolioLineage = {waterlooProjects, compactTeaching, schoolTrail};
})();

;
/* _selected-work.js */
(() => {
  const projects = [
    {
      name: 'Handwritten digit recognition', url: '/ML',
      topics: 'ai-software', context: 'Stanford Online · Machine learning',
      detail: 'A MATLAB course project on training a neural network to recognize handwritten digits.',
      image: 'media/project-digits.webp', alt: 'Handwritten numerals from the training set.'
    },
    {
      name: 'Contactless ECG electrodes', url: '/ecg',
      topics: 'Devices', context: 'McMaster · ECG research',
      detail: 'I repaired and tested prototype boards that could pick up a heartbeat through a shirt sleeve.',
      image: 'media/project-ecg.webp', alt: 'Prototype electrode with its amplifier board exposed.'
    },
    {
      name: 'Data structures in C++', url: '/ece250',
      topics: 'ai-software', context: 'Waterloo · ECE 250',
      detail: 'My Waterloo course notes and implementations, from linked lists to finding the critical path in a graph.',
      image: 'media/project-graph.webp', alt: 'A directed graph with two possible paths and weighted edges.', style: 'graph'
    }
  ];
  const photographs = {
    name: 'Travel photographs', url: '/travel.html',
    detail: 'A butterfly in Sudbury, the Rupununi savannah and other stops along the way.',
    image: 'media/project-butterfly.webp', alt: 'A butterfly resting on a hand in a conservatory in Sudbury.'
  };
  const identification = {
    name: 'Nonlinear system identification',
    topics: 'Modelling', context: 'Queen’s · ELEC 841',
    detail: 'I used fast orthogonal search to identify which polynomial terms could predict a noisy simulated system.',
    image: 'media/project-fos.webp', alt: 'A dashed red model curve follows the black simulated output across the test inputs.',
    caption: 'Queen’s · ELEC 841. I fitted the model to noisy training data and checked its predictions on a separate test set. A cubic tracked the test output closely, although the equation I used to generate it included a fourth-degree term.'
  };
  const trialByClassifier = {
    featured: true,
    name: 'Trial by Classifier',
    topics: 'ai-software', context: 'Queen’s · ELEC 872',
    detail: 'I used logistic regression to predict Reddit verdicts and compared it with support vector machines and naïve Bayes.',
    image: 'media/project-trial.webp', alt: 'Word cloud from the report, with “friend” and “wanting” among the most frequent words.'
  };

  const papers = [
    {
      id: 'queens-phd', label: 'Williams & Kabiri Ameri · under review',
      title: 'Strain-engineering using an auxetic interface for wearable stretchable electronics'
    },
    {
      id: 'harvard-wyss', label: 'Alvarenga et al. · APL Materials, 2018',
      title: 'Research Update: Liquid gated membrane filtration performance with inorganic particle suspensions',
      url: 'https://doi.org/10.1063/1.5047480'
    },
    {
      id: 'mit-karnik', label: 'Wang et al. · Nano Letters, 2017',
      title: 'Single-Layer Graphene Membranes Withstand Ultrahigh Applied Pressure',
      url: 'https://doi.org/10.1021/acs.nanolett.7b00442'
    }
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function link(href, className, text) {
    const anchor = element('a', className, text);
    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    return anchor;
  }

  function addReferences(reader, timeline) {
    for (const paper of papers) {
      const entry = timeline.entries.find(row => row.id === paper.id).querySelector('.entry');
      if (paper.url) {
        const citation = link(paper.url, 'research-citation', paper.label + ' ↗');
        citation.setAttribute('aria-label', paper.title + '. ' + paper.label);
        citation.title = paper.title;
        entry.append(citation);
      } else if(reader.closest('[data-history-study]')){
        const citation = element('p', 'research-citation launch-citation', paper.label + ' at ');
        citation.append(element('cite', '', 'Advanced Materials Technologies'));
        citation.title = paper.title;
        entry.append(citation);
      } else if(reader.closest('[data-transition]')){
        const citation=element('p','research-citation paper-in-review');
        citation.append('C. Williams & S. Kabiri Ameri. ',element('cite','',paper.title),
          '. Under review at Advanced Materials Technologies.');
        entry.append(citation);
      } else {
        const details = element('details', 'research-citation');
        details.append(element('summary', 'citation-label', paper.label), element('cite', 'citation-title', paper.title));
        entry.append(details);
        // Opening the title can move the nearby thumbnail and its tracked point.
        details.addEventListener('toggle', () => reader.dispatchEvent(new Event('scroll')));
      }
    }
  }

  window.addSelectedWork = function(reader, timeline) {
    addReferences(reader, timeline);
    const section = element('section', 'selected-projects');
    section.id = 'selected-projects';
    section.setAttribute('aria-labelledby', 'selected-projects-title');
    const heading = element('header', 'work-heading');
    const title = element('h2', '', 'Selected projects');
    title.id = 'selected-projects-title';
    const checkpoint = reader.closest('[data-checkpoint]');
    heading.append(title);
    if (!checkpoint) heading.append(link('/', 'work-archive', 'Project archive ↗'));
    const grid = element('ul', 'work-grid');
    const index = reader.closest('[data-project-index]');
    const catalogue = [...projects, checkpoint ? identification : photographs];
    if (index) catalogue.unshift(trialByClassifier);
    for (const project of catalogue) {
      const item = element('li', 'work-item');
      const control = project.url ? link(project.url, 'work-link')
        : project.caption ? element('summary', 'work-link') : element('div', 'work-preview');
      const frame = element('span', 'work-image' + (project.style ? ' ' + project.style : ''));
      const img = new Image();
      img.loading = 'lazy';
      img.alt = project.alt;
      img.src = project.image;
      frame.append(img);
      const body = element('div', 'work-copy');
      if (index) {
        if (project.featured) item.classList.add('project-feature');
        item.dataset.topics = project.topics;
        body.append(element('span','project-context',project.context));
      }
      body.append(element('h3', '', project.name), element('p', '', project.detail));
      control.append(frame, body);
      if (project.caption) {
        const details = element('details', 'work-study');
        body.append(element('span', 'study-toggle', 'View the fit'));
        const figure = element('figure', 'study-fit');
        figure.append(img.cloneNode(), element('figcaption', '', project.caption));
        details.append(control, figure);
        item.append(details);
      } else item.append(control);
      grid.append(item);
    }
    section.append(heading, grid);
    reader.querySelector('.footer').before(section);
  };
})();

;
/* _career-rail.js */
// Keep scroll distances native. The same lane can be read by touch, keyboard
// or a screen reader while the rest of the chronology moves vertically.
window.addCareerRail = function(reader) {
  const notes = reader.querySelector('.doctoral-notes');
  if (!notes || reader.classList.contains('has-career-rail')) return;
  reader.classList.add('has-career-rail');
  const groups = [];
  for (const detail of notes.querySelectorAll('details')) {
    const label = detail.querySelector('summary strong').textContent;
    const values = [...detail.querySelectorAll('li')].map(item => item.textContent);
    groups.push({label, values});
  }
  const service = notes.querySelector('p');
  groups.push({label:service.querySelector('strong').textContent,
    values:[service.querySelector('span').textContent]});
  const list = document.createElement('dl');
  list.className='course-rail';
  const lanes = groups.map(({label,values}) => {
    const row=document.createElement('div'), heading=document.createElement('dt');
    heading.textContent=label;
    const body=document.createElement('dd'), lane=document.createElement('div');
    lane.className='course-lane';
    lane.tabIndex=0;
    lane.setAttribute('role','group');
    lane.setAttribute('aria-label',label==='TA'?'Teaching assistant courses':label);
    for(const value of values){
      const item=document.createElement('span');
      const match=value.match(/^(.*) (\[[^\]]+\])$/);
      if(match){
        item.textContent=match[1]+' ';
        const code=document.createElement('small');code.textContent=match[2];item.append(code);
      } else item.textContent=value;
      lane.append(item);
    }
    body.append(lane);row.append(heading,body);list.append(row);
    lane.addEventListener('keydown',e=>{
      const step=lane.clientWidth*.65;
      const destinations={ArrowLeft:lane.scrollLeft-step,ArrowRight:lane.scrollLeft+step,
        Home:0,End:lane.scrollWidth};
      if(!Object.hasOwn(destinations,e.key))return;
      e.preventDefault();lane.scrollLeft=destinations[e.key];
    });
    return lane;
  });
  notes.replaceChildren(list);
  if (window.refinePhdNotes) return;

  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, hover=false, held=false, releaseTimer=0;
  let active=0, frame=0, since=0, start=0, finish=0;
  const range=lane=>Math.max(0,lane.scrollWidth-lane.clientWidth);
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;since=0;
  }
  function permitted(){
    return visible && !document.hidden && !hover && !held &&
      !notes.contains(document.activeElement) && !reduced.matches && reader.dataset.paused!=='true';
  }
  function animate(now){
    frame=0;
    if(!permitted()){since=0;return}
    if(!since){
      let checked=0;
      while(checked<lanes.length && range(lanes[active])<2){
        active=(active+1)%lanes.length;checked++;
      }
      if(checked===lanes.length)return;
      since=now;start=lanes[active].scrollLeft;finish=range(lanes[active]);
    }
    const lane=lanes[active];
    const elapsed=Math.max(0,now-since-1000);
    const travel=(finish-start)/.029;
    if(elapsed<travel)lane.scrollLeft=start+elapsed*.029;
    else if(elapsed<travel+1500)lane.scrollLeft=finish;
    else{
      // Rewind only the line whose entire contents have been on screen.
      lane.scrollLeft=0;active=(active+1)%lanes.length;since=0;
    }
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    if(!permitted()){stop();return;}
    if(!frame)frame=requestAnimationFrame(animate);
  }
  function hold(){held=true;clearTimeout(releaseTimer);sync();}
  function release(){
    clearTimeout(releaseTimer);
    releaseTimer=setTimeout(()=>{held=false;sync();},3000);
  }
  notes.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync();}});
  notes.addEventListener('pointerleave',()=>{hover=false;sync();});
  notes.addEventListener('pointerdown',hold);
  window.addEventListener('pointerup',()=>{if(held)release();});
  window.addEventListener('pointercancel',()=>{if(held)release();});
  notes.addEventListener('focusin',sync);
  notes.addEventListener('focusout',()=>queueMicrotask(sync));
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},
    {root:reader,threshold:.15}).observe(notes);
  const resize=new ResizeObserver(()=>{stop();sync();});
  lanes.forEach(lane=>resize.observe(lane));
  new MutationObserver(sync).observe(reader,{attributes:true,attributeFilter:['data-paused']});
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
};

;
/* _return-rail.js */
window.addReturnRail = function(reader) {
  const history = reader.querySelector('.career-runway > .history');
  if (!history || reader.classList.contains('has-return-rail')) return;
  const head = history.querySelector('.history-head');
  const title = head.querySelector('h2');
  const doctoralLink = reader.querySelector('.intro a[href="#queens-phd"]');
  const doctoralTitle = reader.querySelector('#queens-phd .org');
  const projects = reader.querySelector('.selected-projects');
  const footer = reader.querySelector('.footer');

  // Extending the containing block lets the original sticky bar follow the
  // reader through projects. Its scroll-driven list of schools stays intact.
  reader.classList.add('has-return-rail');
  history.append(projects, footer);
  history.setAttribute('role', 'presentation');
  history.removeAttribute('aria-labelledby');
  const jobs = history.querySelector('.jobs');
  jobs.setAttribute('role', 'region');
  jobs.setAttribute('aria-labelledby', title.id);

  const home = document.createElement('a');
  home.href = doctoralLink.hash;
  home.className = 'return-rail-link';
  home.setAttribute('aria-label', 'Career history, return to doctoral research at Queen’s University');
  home.append(...title.childNodes);
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↑';
  home.append(arrow);
  title.append(home);
  doctoralTitle.tabIndex = -1;
  function goToDoctorate(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    doctoralLink.click();
    doctoralTitle.focus({preventScroll:true});
  }
  home.addEventListener('click', goToDoctorate);
};

;
/* _wavefront-sheet.js */
// A character cell samples the sloping sheet underneath it. The warm key
// and the reflection across it colour both the bonds and the intervening ink.
(() => {
  const clamp=x=>Math.max(0,Math.min(1,x));
  const mix=(a,b,k)=>a+(b-a)*k;
  function ease(a,b,x) {
    const k=clamp((x-a)/(b-a));
    return k*k*(3-2*k);
  }
  const root3=Math.sqrt(3),tau=2*Math.PI;
  const corners=Array.from({length:6},(_,i)=>[Math.cos(i*tau/6),Math.sin(i*tau/6)]);
  const sites=[],faces=[],bonds=[],seen=new Map(),paired=new Set();
  function vertex(u,v) {
    const key=Math.round(100*u)+','+Math.round(100*v);
    if(!seen.has(key)){seen.set(key,sites.length);sites.push([u,v]);}
    return seen.get(key);
  }
  for(let q=-17;q<=11;q++)for(let r=-17;r<=17;r++){
    const u=1.5*q,v=root3*(r+.5*q);
    if(Math.abs(v)>10)continue;
    const ids=corners.map(([dx,dy])=>vertex(u+dx,v+dy));
    faces.push({u,v,ids});
    ids.forEach((a,i)=>{
      const b=ids[(i+1)%6],key=Math.min(a,b)+'/'+Math.max(a,b);
      if(!paired.has(key)){paired.add(key);bonds.push([a,b]);}
    });
  }

  const marks='.,:;=+xX#',hues=11,tones=18;
  const softerKey=document.querySelector('.folio[data-channel-study]');
  const warm=[[122,78,60],[226,153,100],softerKey?[248,226,195]:[255,237,204]];
  const blue=[[71,92,113],[131,181,213],softerKey?[220,234,242]:[226,242,250]];
  const colours=[];
  function sample(stops,value) {
    const i=value<.56?0:1, k=i?(value-.56)/.44:value/.56;
    return stops[i].map((c,j)=>mix(c,stops[i+1][j],k));
  }
  for(let h=0;h<hues;h++)for(let s=0;s<tones;s++){
    const key=sample(warm,s/(tones-1)),fill=sample(blue,s/(tones-1));
    const rgb=key.map((v,i)=>Math.round(mix(v,fill[i],h/(hues-1))));
    colours.push({rgb,style:'rgb('+rgb.join(',')+')'});
  }
  function colour(h,s) {
    return Math.round(clamp(h)*(hues-1))*tones+Math.round(clamp(s)*(tones-1));
  }

  // The low-resolution continuous colour beneath the type is sampled on the
  // same grid. A single raster prevents seams or one bright disk per hexagon.
  let buffer;
  function field(w,h,dx,dy) {
    const cols=Math.ceil(w/dx),rows=Math.ceil(h/dy);
    if(buffer&&buffer.cols===cols&&buffer.rows===rows&&buffer.dx===dx)return buffer;
    const n=cols*rows;
    const wash=document.createElement('canvas');wash.width=cols;wash.height=rows;
    const paint=wash.getContext('2d');
    const sx=Math.ceil(dx*1.35),sy=Math.ceil(dy*1.35);
    const plate=document.createElement('canvas');plate.width=cols*sx;plate.height=rows*sy;
    const printer=plate.getContext('2d');
    const stamp=document.createElement('canvas');stamp.width=sx;stamp.height=sy;
    const glyph=stamp.getContext('2d',{willReadFrequently:true});
    glyph.font='600 '+sy+'px Consolas, monospace';glyph.textBaseline='middle';glyph.textAlign='center';
    // Sparse glyph masks let a whole printed frame go to the GPU in one
    // transfer, independent of the number of marks or different ink colours.
    const glyphs=Array.from(marks,mark=>{
      glyph.clearRect(0,0,sx,sy);glyph.fillText(mark,sx*.5,sy*.5);
      const coverage=glyph.getImageData(0,0,sx,sy).data,offset=[],weight=[];
      for(let j=0;j<sy;j++)for(let i=0;i<sx;i++){
        const a=coverage[(j*sx+i)*4+3];
        if(a>4){offset.push(4*(j*plate.width+i));weight.push(a/255);}
      }
      return {offset:new Uint32Array(offset),weight:new Float32Array(weight)};
    });
    const pattern=new Float32Array(n);
    const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const offset=Math.sin(i*112.3+j*71.63)*3572.912;
      pattern[j*cols+i]=.78*(bayer[(j%4)*4+i%4]+.5)/16+.22*(offset-Math.floor(offset));
    }
    buffer={cols,rows,dx,dy,paint,wash,printer,plate,glyphs,sx,sy,pattern,
      print:printer.createImageData(plate.width,plate.height),image:paint.createImageData(cols,rows),
      mark:new Uint8Array(n),shade:new Uint8Array(n),opacity:new Uint8Array(n),depth:new Float32Array(n)};
    return buffer;
  }

  window.wavefrontSheet=function(args) {
    const {ctx,w,h,t=.35,x,y,mobile,progress:p=0,copyLines=[],copyBounds}=args,site={x,y};
    if(args.anchorOnly)return site;
    const fold=ease(.12,.88,p),dock=ease(.40,1.20,p);
    const width=args.width||w*.55,height=args.height||h*.58,span=Math.min(width,height);
    const open=Math.min(w*(mobile?.091:.055),h*.11);
    const bonded=args.variant==='bondedzoom';
    const approach=bonded?ease(1.64,2.13,p):0;
    const pitch=mix(mix(.84,.70,fold),.36,approach),lift=Math.sqrt(1-pitch*pitch);
    let size=mix(open,Math.min(open*1.08,Math.max(mobile?24:36,span*.17)),dock)*
      mix(1,1.26,ease(1.04,1.70,p));
    if(bonded){
      // At the photograph the viewer can count adjacent rings. Increase
      // their actual projected bond length as the camera enters one site.
      const patchSize=mix(size,args.patchPitch||Math.max(17,span*.102),ease(.92,1.53,p));
      const closeSize=args.closePitch||span*.61;
      size=patchSize*Math.pow(Math.max(1,closeSize/patchSize),approach);
    }
    const turn=.09-.07*fold,ct=Math.cos(turn),st=Math.sin(turn);
    const bank=-.39-.092*fold+.019*Math.sin(.21*t+.45),cb=Math.cos(bank),sb=Math.sin(bank);
    const across=mix(6.6,4.25,fold);
    const ax=ct*cb-st*pitch*sb,ay=-st*cb-ct*pitch*sb;
    const bx=ct*sb+st*pitch*cb,by=-st*sb+ct*pitch*cb;
    const fadeCopy=1-ease(.04,.73,p),boxes=copyLines.length?copyLines:(copyBounds?[copyBounds]:[]);
    const rx=mix(2.8*w,Math.max(width*.62,mobile?101:182),dock);
    const ry=mix(2*h,Math.max(height*.66,mobile?92:142),dock);
    const alpha=ctx.globalAlpha;
    function cover(px,py) {
      let a=1-ease(.69,1.06,Math.hypot((px-x)/rx,(py-y)/ry));
      if(!copyBounds||fadeCopy<.002||px<copyBounds.left-58||px>copyBounds.right+58||
        py<copyBounds.top-58||py>copyBounds.bottom+58)return a;
      let nearest=58;
      for(const box of boxes){
        const dx=Math.max(box.left-px,px-box.right,0),dy=Math.max(box.top-py,py-box.bottom,0);
        nearest=Math.min(nearest,Math.hypot(dx,dy));
      }
      return a*(1-.99*fadeCopy*(1-ease(1,54,nearest)));
    }
    function slope(u,v) {
      const horizontal=ax*(u-1)+ay*v-1.32*t,transverse=bx*(u-1)+by*v;
      const warp=.32*transverse-.09*t+.60;
      const a=.43*horizontal+.14*transverse+.70*Math.sin(warp)+.83;
      const b=.18*horizontal-.46*transverse+.42;
      const ca=1.60*Math.cos(a),ccb=.59*Math.cos(b);
      const du=.43*ca+.18*ccb, dv=(.14+.224*Math.cos(warp))*ca-.46*ccb;
      const n=1/Math.sqrt(1+du*du+dv*dv);
      // The softbox and the cool side of the environment meet in a broad
      // shoulder. Both follow the surface normal, including on a held frame.
      const key=ease(-.47,.58,n*(du+.16*dv));
      const cross=ease(-.03,.56,n*(-dv-.28*du));
      const rim=ease(.08,.47,n*(-dv+.17*du));
      return {z:1.60*Math.sin(a)+.59*Math.sin(b),tone:clamp(.14+.78*key+.17*rim+.16*cross),
        hue:.94*cross*(1-.37*key)};
    }
    const base=slope(1,0).z;
    function project(u,v) {
      const s=slope(u,v),z=(s.z-base)*(1-.97*approach);
      const du=(u-1)*ct-v*st,dv=(u-1)*st+v*ct,projectedY=dv*pitch-z*lift;
      const depth=dv*lift+z*pitch,mag=1/(1-.012*depth);
      return {x:x+size*mag*(du*cb-projectedY*sb),y:y+size*mag*(du*sb+projectedY*cb),
        tone:s.tone,hue:s.hue,depth,opacity:1-ease(across*.54,across,Math.abs(dv-.38*Math.sin(du*.42-.7)))};
    }
    if(bonded&&p>1.28){
      // The tracked vertex (1,0) belongs to three hexagons. Both the
      // retained bond stubs and the orbital use its projected local frame.
      site.bonds=[[2,0],[.5,root3/2],[.5,-root3/2]].map(([u,v])=>{
        const point=project(u,v);
        return {x:point.x-x,y:point.y-y};
      });
      // The cross product of the local surface tangents supplies the
      // orbital axis, including during the gently flattening patch.
      const u=project(1.002,0),v=project(1,.002);
      const nx=(u.y-y)*v.depth-u.depth*(v.y-y);
      const ny=u.depth*(v.x-x)-(u.x-x)*v.depth;
      site.angle=Math.atan2(nx,-ny);
      site.bondLength=size;
    }
    if(args.geometryOnly)return site;
    const nodes=sites.map(([u,v])=>project(u,v));
    const dy=mobile?7.5:8.5,dx=mobile?5.0:5.8;
    const grid=field(w,h,dx,dy),{cols,rows,mark,shade,opacity,depth,image}=grid;
    image.data.fill(0);mark.fill(0);depth.fill(-Infinity);
    function triangle(c,a,b) {
      const determinant=(a.x-c.x)*(b.y-c.y)-(a.y-c.y)*(b.x-c.x);
      if(Math.abs(determinant)<.1)return;
      const left=Math.max(0,Math.ceil(Math.min(c.x,a.x,b.x)/dx-.5));
      const right=Math.min(cols-1,Math.floor(Math.max(c.x,a.x,b.x)/dx-.5));
      const top=Math.max(0,Math.ceil(Math.min(c.y,a.y,b.y)/dy-.5));
      const bottom=Math.min(rows-1,Math.floor(Math.max(c.y,a.y,b.y)/dy-.5));
      const du=(b.y-c.y)/determinant,dv=(c.y-a.y)/determinant;
      const bondHeight=Math.abs(determinant)/Math.max(1,Math.hypot(b.y-a.y,b.x-a.x));
      for(let j=top;j<=bottom;j++){
        const py=(j+.5)*dy,relY=py-c.y;
        let wa=du*((left+.5)*dx-c.x)-(b.x-c.x)*relY/determinant;
        let wb=dv*((left+.5)*dx-c.x)+(a.x-c.x)*relY/determinant;
        for(let i=left;i<=right;i++,wa+=du*dx,wb+=dv*dx){
          const wc=1-wa-wb;
          if(wa<0||wb<0||wc<0)continue;
          const idx=j*cols+i,z=c.depth*wc+a.depth*wa+b.depth*wb;
          if(z<depth[idx])continue;
          const local=(c.opacity*wc+a.opacity*wa+b.opacity*wb)*cover((i+.5)*dx,py);
          if(local<.009)continue;
          depth[idx]=z;
          const value=c.tone*wc+a.tone*wa+b.tone*wb,cool=c.hue*wc+a.hue*wa+b.hue*wb;
          const pixel=idx*4,col=colour(cool,value),rgb=colours[col].rgb;
          image.data[pixel]=rgb[0];image.data[pixel+1]=rgb[1];image.data[pixel+2]=rgb[2];
          image.data[pixel+3]=Math.round(local*(12+28*value+12*cool));
          const edge=1-ease(.65,dy*.58,wc*bondHeight);
          const dither=grid.pattern[idx],density=.12+.64*value+.12*cool+.22*edge;
          if(dither>density){mark[idx]=0;continue;}
          const strength=clamp(.09+.84*value+.09*cool+.15*edge-.28*dither);
          mark[idx]=1+Math.round(strength*(marks.length-1));
          shade[idx]=colour(cool,clamp(value+.10*edge));
          opacity[idx]=Math.round(255*local*(.25+.58*strength+.11*edge));
        }
      }
    }
    for(const f of faces){
      const c=project(f.u,f.v);
      if(c.x< -size*1.6||c.x>w+size*1.6||c.y< -size*1.6||c.y>h+size*1.6)continue;
      for(let j=0;j<6;j++){
        const a=nodes[f.ids[j]],b=nodes[f.ids[(j+1)%6]];
        if(c.opacity+a.opacity+b.opacity>.015)triangle(c,a,b);
      }
    }
    grid.paint.putImageData(image,0,0);
    ctx.save();ctx.globalAlpha=alpha;ctx.imageSmoothingEnabled=true;
    ctx.drawImage(grid.wash,0,0,cols*dx,rows*dy);
    const page=grid.print.data;page.fill(0);
    for(let i=0;i<mark.length;i++){
      if(!mark[i])continue;
      const rgb=colours[shade[i]].rgb,{offset,weight}=grid.glyphs[mark[i]-1];
      const start=4*((i%cols)*grid.sx+Math.floor(i/cols)*grid.sy*grid.plate.width);
      for(let j=0;j<offset.length;j++){
        const pixel=start+offset[j];
        page[pixel]=rgb[0];page[pixel+1]=rgb[1];page[pixel+2]=rgb[2];
        page[pixel+3]=opacity[i]*weight[j];
      }
    }
    grid.printer.putImageData(grid.print,0,0);
    ctx.drawImage(grid.plate,0,0,cols*dx,rows*dy);
    ctx.lineCap='round';
    for(const [ai,bi] of bonds){
      const a=nodes[ai],b=nodes[bi],mx=(a.x+b.x)*.5,my=(a.y+b.y)*.5;
      if(mx< -size||mx>w+size||my< -size||my>h+size)continue;
      const local=(a.opacity+b.opacity)*.5*Math.min(cover(mx,my),cover(a.x,a.y),cover(b.x,b.y));
      if(local<.02)continue;
      const value=(a.tone+b.tone)*.5;
      ctx.strokeStyle=colours[colour((a.hue+b.hue)*.5,.34+.64*value)].style;
      ctx.globalAlpha=alpha*local*(.50+.31*value);ctx.lineWidth=.8+.31*value;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    ctx.restore();
    return site;
  };
})();

;
/* _press-card.js */
(() => {
  function element(tag, className, text = '') {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  }

  // Each caption does one job: say who or what is pictured, or credit the
  // image. Service is noted beside the NFK story, not attributed to it.
  const captions = {
    'NanoFabrication Kingston':
      'As one of NFK’s most experienced cleanroom users, I served on its Technical Advisory Committee.',
    'Wyss Institute':
      'Wyss Institute illustration, published a year before my 2017 placement.'
  };

  function pressEntry(entry, captionId, date, iso) {
    const story = entry.outlet in captions ? {...entry, note:captions[entry.outlet]} : entry;
    const group = element('article','news-pair-group');
    group.setAttribute('aria-label',story.outlet);
    const head = element('header','news-pair-head');
    const time = element('time','coverage-date',date);
    time.dateTime = iso;
    head.append(element('span','news-pair-kind','Press coverage'),time);

    const track = element('div','news-pair-track');
    const card = element('a','news-pair-link press-primary');
    card.href = story.url;
    card.target = '_blank';
    card.rel = 'noopener';
    card.setAttribute('aria-label',story.title+' — '+story.outlet);
    const media = element('span','news-pair-media');
    const image = new Image(520,347);
    image.src = story.image;
    image.alt = story.alt;
    if (story.focus) image.style.objectPosition = story.focus;
    media.append(image);

    const body = element('div','news-pair-body');
    const source = element('span','news-pair-outlet',story.outlet);
    const arrow = element('span','news-pair-external',' ↗');
    arrow.setAttribute('aria-hidden','true');
    source.append(arrow);
    body.append(element('h4','news-pair-title',story.title),source);
    if (story.note) {
      const note = element('small','news-pair-note',story.note);
      note.id = captionId;
      card.setAttribute('aria-describedby',note.id);
      body.append(note);
    }
    card.append(media,body);
    track.append(card);
    group.append(head,track);
    return group;
  }

  window.buildWorkroomPressCard = ({key, label, date, iso, editions}) => {
    const coverage = element('aside','news-pair coverage-item coverage-'+key);
    coverage.setAttribute('aria-label',label+' press coverage');
    editions.forEach((story,i) => coverage.append(pressEntry(story,key+'-caption-'+i,date,iso)));
    return coverage;
  };
})();

;
/* _coverage-editions.js */
(() => {
  const fellowship = {
    key:'fellowship', label:'IBET fellowship', kind:'Fellowship news', date:'16 Nov 2021', iso:'2021-11-16',
    editions:[
      {outlet:'Smith Engineering', title:'Queen’s first IBET fellow studies wearable tech',
        image:'media/press-smith.webp', focus:'60% 45%', alt:'Chris at a cleanroom microscope, with an inset of his father in his lab.',
        note:'My father in his lab (inset) and me at Queen’s.',
        url:'https://smithengineering.queensu.ca/news/2021/11/Inaugural-IBET-Momentum-Fellowship-recipient-Chris-Williams-to-study-wearable-tech-that-monitors-health.html'},
      {outlet:'NanoFabrication Kingston', title:'Chris Williams named inaugural IBET fellow',
        image:'media/press-nfk.webp', alt:'Chris working at a cleanroom instrument under amber safelight.',
        note:'Under amber light in the cleanroom.',
        url:'https://nanofabkingston.ca/chris-williams-receives-the-inaugural-ibet-momentum-fellowship-at-queens/'}
    ]
  };
  const wyss = {
    key:'wyss', label:'Liquid-gated membranes', kind:'Lab news', date:'29 Jun 2016', iso:'2016-06-29',
    editions:[{outlet:'Wyss Institute', title:'Bioinspired filtration wins a TechConnect award',
      image:'media/press-wyss.webp', alt:'Wyss Institute illustration of a pore opening in a liquid-gated membrane.',
      note:'The filtration platform before my placement.',
      url:'https://wyss.harvard.edu/news/bioinspired-energy-efficient-filtration-mechanism-wins-techconnect-award/'}]
  };
  const microscopy = {
    title:'Graphene holds up under high pressure', image:'media/press-mit.webp',
    alt:'Graphene membranes before and after burst testing. The marked upper-right pore is intact before loading.',
    note:'Image courtesy of the researchers'
  };
  const mitReprint = {...microscopy, outlet:'Phys.org · MIT News reprint', url:'https://phys.org/news/2017-04-graphene-high-pressure.html'};
  const mit = {
    key:'mit', label:'Graphene membranes', kind:'Research in the news', date:'24 Apr 2017', iso:'2017-04-24',
    editions:[
      {...microscopy, outlet:'MIT News', url:'https://news.mit.edu/2017/graphene-high-pressure-desalination-more-productive-0424'},
      mitReprint
    ]
  };

  function node(tag, className, text) {
    const e = document.createElement(tag);
    e.className = className;
    if (text) e.textContent = text;
    return e;
  }
  function linked(label, url) {
    const a = node('a', 'coverage-source', label);
    a.href = url;
    const arrow = node('span', 'coverage-external', ' ↗');
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
    return a;
  }

  // The original single-thumbnail treatment is still used by archived studies.
  function legacyFeature(group, variant) {
    const family = variant !== 'section';
    const queens = group === fellowship;
    const editions = queens && !family ? [...group.editions].reverse() : group.editions;
    const story = editions[0];
    const headline = queens ? 'Queen’s names its first IBET Momentum Fellow' :
      group === wyss ? 'Wyss team receives TechConnect award for liquid-gated membranes' : story.title;
    const caption = queens ? (family ? 'My father in his lab, inset, and me in the cleanroom at Queen’s.' :
      'In the cleanroom at NanoFabrication Kingston.') : group === wyss ?
      'The filtration platform before my 2017 placement. Illustration by the Wyss Institute.' : 'Image courtesy of the researchers';
    const article = node('aside', 'coverage-item coverage-'+group.key);
    article.setAttribute('aria-label',group.kind+' · '+headline);
    const meta = node('header','coverage-meta');
    const time = node('time','coverage-date',queens ? '16 Nov 2021' : group.date);
    time.dateTime = queens ? '2021-11-16' : group.iso;
    meta.append(node('span','coverage-kind',group.kind), time);
    const figure = node('figure','coverage-figure');
    const image = node('img','coverage-image');
    image.src = story.image;
    image.alt = story.alt;
    image.width = 520;
    image.height = 347;
    figure.append(image,node('figcaption','coverage-caption',caption));
    const text = node('div','coverage-copy');
    const heading = node('h4','coverage-title',headline);
    const sources = node('p','coverage-links');
    for (const edition of editions) {
      const label = group === mit && edition !== story ? 'Republished by Phys.org' : edition.outlet;
      sources.append(linked(label,edition.url));
    }
    text.append(heading,sources);
    article.append(meta,figure,text);
    return article;
  }
  window.mountCoverageEdition = (reader,variant) => {
    const old = reader.querySelector('.fellowship-press');
    const rig = reader.querySelector('#harvard-wyss > .archive');
    const pore = reader.querySelector('#mit-karnik .pore-track');
    if (!old || !rig || !pore) return;
    reader.dataset.coverageEdition = variant;
    const staticPress = window.buildWorkroomPressCard;
    const render = staticPress ?? (reader.closest('[data-workroom-focus]') ?
      group => window.buildNewsGroup(group,reader) : group => legacyFeature(group,variant));
    old.replaceWith(render(fellowship));
    rig.replaceWith(render(wyss));
    pore.append(render(staticPress ? {...mit, editions:[mitReprint]} : mit));
  };
})();

;
/* _checkpoint-notes.js */
// The career rail has already assembled the course names and committee from
// the timeline. Reuse those records in a disclosure that works while paused.
window.refinePhdNotes = function(reader) {
  const rail = reader.querySelector('.doctoral-notes .course-rail');
  if (!rail) return;
  const [lectures, assistantships, service] = rail.children;
  const courses = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Guest lectures and TA work';
  courses.append(summary);

  const subjects = document.createElement('dl');
  subjects.className = 'course-subjects';
  for (const [row, label] of [[lectures, 'Guest lectures'], [assistantships, 'Teaching assistant']]) {
    const group = document.createElement('div');
    const role = document.createElement('dt');
    role.textContent = label;
    const names = document.createElement('dd');
    const list = document.createElement('ul');
    for (const course of row.querySelector('.course-lane').children) {
      const item = document.createElement('li');
      item.append(...course.childNodes);
      list.append(item);
    }
    names.append(list);
    group.append(role, names);
    subjects.append(group);
  }
  if(reader.closest('[data-transition]')){
    lectures.remove();
    assistantships.remove();
    rail.before(subjects);
    rail.className='degree-contributions';
    const press=document.createElement('a');
    press.className='fellowship-press';
    press.href='https://nanofabkingston.ca/chris-williams-receives-the-inaugural-ibet-momentum-fellowship-at-queens/';
    press.target='_blank'; press.rel='noopener';
    const source=document.createElement('span');
    source.textContent='News article · November 2021';
    const headline=document.createElement('strong');
    headline.textContent='Queen’s inaugural IBET Momentum Fellow';
    const read=document.createElement('span'); read.textContent='Read at NanoFabrication Kingston ↗';
    press.append(source,headline,read);
    rail.after(press);
    const cpr=reader.querySelector('#mcmaster-cpr .summary');
    cpr.append(' I helped draft the patent application for the low-cost training manikin.');
    return;
  }
  courses.append(subjects);
  lectures.querySelector('dt').textContent = 'Teaching';
  lectures.querySelector('dd').replaceChildren(courses);
  const committee = service.querySelector('dd');
  committee.textContent = committee.textContent;
  assistantships.remove();
  rail.className = 'degree-contributions';
};

;
/* _comparison-control.js */
(() => {
  const restSrc = 'media/fem-rest.webp';
  const extendedSrc = 'media/fem-loaded.webp';
  const padSrc = 'media/fem-pad.webp';
  const hingeSrc = 'media/fem-hinge.webp';
  function element(tag, cls, text) {
    const e=document.createElement(tag);
    if (cls) e.className=cls;
    if (text) e.textContent=text;
    return e;
  }
  function picture(src,alt) {
    const img=new Image();
    img.alt=alt;img.src=src;return img;
  }
  function endpoint(extended) {
    const state=element('div','pc-state '+(extended?'pc-extended':'pc-rest'));
    const geom=element('div','pc-geometry');
    geom.append(picture(extended?extendedSrc:restSrc,extended?'FEM solution for the open frame.':'FEM solution for the folded frame.'));
    state.append(geom,element('i','pc-pad'));
    return state;
  }
  function scale() {
    const bar=element('div','pc-scale');
    bar.append(element('span','','von Mises stress'),element('span','','0'),element('i'),element('span','','400 kPa'));
    return bar;
  }
  function details() {
    const group=element('div','pc-details');
    for (const [src,label] of [[padSrc,'Mounting pad'],[hingeSrc,'Folding hinge']]) {
      const tile=element('div');
      tile.append(picture(src,'Full-extension field detail of the '+label.toLowerCase()+'.'),element('span','',label));
      group.append(tile);
    }
    return group;
  }
  function button(label) {
    const b=element('button','pc-action',label);
    b.type='button';
    return b;
  }
  function setupComparison(fig,stage,actions,bay) {
    const split=element('input','pc-input');
    split.type='range'; split.min='0';split.max='100';split.step='1';
    split.setAttribute('aria-label','Move the divider between at rest and full extension');
    const rule=element('div','pc-divider');
    const grip=element('span','pc-grip','‹ ›');
    rule.setAttribute('aria-hidden','true');rule.append(grip);
    stage.append(rule,split);
    const replay=button('Replay wipe'),toggle=button('Show both');
    actions.append(replay,toggle);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const reader=bay.closest('.reader');
    let frame=0,played=false,visible=false,manual=false,parallel=false,scrollSplit=50;
    const workroom=!!bay.closest('[data-workroom-focus]');
    function isStill() {
      if (workroom && reader?.hasAttribute('data-paused')) return reader.dataset.paused==='true';
      return reduced.matches || reader?.dataset.paused==='true';
    }
    let prefersStill=isStill();
    function setSplit(n) {
      const value=Math.max(0,Math.min(100,n));
      fig.style.setProperty('--pc-split',value.toFixed(2)+'%');
      const rounded=Math.round(value);
      split.value=String(rounded);
      split.setAttribute('aria-valuetext',rounded+'% at rest, '+(100-rounded)+'% full extension');
    }
    function stop() {cancelAnimationFrame(frame);frame=0}
    function usePair(pair) {
      stop();parallel=pair;
      fig.classList.toggle('pc-pair',pair);
      split.hidden=rule.hidden=pair;
      replay.hidden=pair;
      toggle.textContent=pair?'Compare frames':'Show both';
      toggle.setAttribute('aria-pressed',String(pair));
    }
    // The reveal demonstrates the local divider and returns it to a readable
    // half-split. No part of this interaction advances or intercepts page scroll.
    function play(requested=false) {
      if (parallel || (prefersStill && !requested)) return;
      stop();played=true;
      const start=performance.now(), initial=Number(split.value);
      const points=[[0,initial],[250,initial],[1020,93],[1980,7],[2780,50]];
      function tick(now) {
        const t=now-start;
        if (t>=2780 || document.hidden) {setSplit(50);frame=0;return}
        let i=1;
        while(points[i][0]<t) i++;
        const [a,b]=[points[i-1],points[i]];
        const f=Math.max(0,(t-a[0])/(b[0]-a[0]));
        setSplit(a[1]+(b[1]-a[1])*(.5-.5*Math.cos(Math.PI*f)));
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    function syncMotion() {
      const still=isStill();
      if (still===prefersStill) return;
      prefersStill=still;stop();
      if (!still && visible && !played && !manual) play();
    }
    split.addEventListener('pointerdown',()=>{stop();manual=true});
    split.addEventListener('keydown',()=>{stop();manual=true});
    split.addEventListener('input',()=>{stop();manual=true;setSplit(Number(split.value))});
    replay.addEventListener('click',()=>{manual=true;play(true)});
    toggle.addEventListener('click',()=>{
      manual=true;usePair(!parallel);
      if (!parallel) {setSplit(workroom?scrollSplit:50);split.focus({preventScroll:true})}
    });
    if (workroom) {
      replay.remove();
      usePair(false);
      window.followFigureScroll(reader,stage,fraction => {
        scrollSplit=100*(1-fraction);
        if (!parallel) setSplit(scrollSplit);
      });
      return;
    }
    reduced.addEventListener('change',syncMotion);
    if (reader) new MutationObserver(syncMotion).observe(reader,{attributes:true,attributeFilter:['data-paused']});
    setSplit(50);usePair(false);
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting && entry.intersectionRatio>=.55;
      if (visible && !played && !manual) play();
      if (!visible && frame) {stop();setSplit(50)}
    },{root:reader,threshold:[0,.55]}).observe(stage);
  }
  window.mountPortfolioComparison = (bay,variant) => {
    bay.removeAttribute('aria-hidden');bay.classList.add('pc-bay');
    const study = bay.closest('[data-device-study]')?.dataset.deviceStudy;
    if (study === 'load' && window.mountFrameLoad) return window.mountFrameLoad(bay);
    if (study === 'print') return window.mountHingePrint(bay);
    const fig=element('figure','pc-figure pc-'+variant);
    const head=element('div','pc-head');
    head.append(element('span','pc-title',variant==='journal'?'Stress at full extension':'Frame under load'),element('span','pc-kicker','COMSOL'));
    const stage=element('div','pc-stage');
    if (variant!=='journal') stage.append(endpoint(false));
    stage.append(endpoint(true));
    const labels=element('div','pc-labels');
    labels.append(element('span','','At rest'),element('span','','Full extension'));
    fig.append(head,stage);
    if (variant==='journal') fig.append(details());
    else fig.append(labels);
    const actions=element('div','pc-actions');
    fig.append(scale(),element('figcaption','pc-caption',variant==='journal' ?
      'At full extension the frame carries the highest stress in its hinges, away from the device mounting pad.' :
      'The blue mark locates the device mounting pad. The frames are shown at equal height.'));
    if (variant==='compare') fig.append(actions);
    else if (variant==='ledger') fig.classList.add('pc-pair');
    bay.append(fig);
    if (variant==='compare') setupComparison(fig,stage,actions,bay);
    if (study === 'load') {
      actions.remove();
      for (const geometry of stage.querySelectorAll('.pc-geometry')) {
        geometry.append(window.deviceInset('Released graphene transistor, enlarged on the mounting pad.'));
      }
      fig.querySelector('.pc-caption').remove();
    }
    return ()=>{};
  };
})();

;
/* _device-study.js */
(() => {
  window.deviceInset = alt => {
    const chip = document.createElement('span');
    chip.className = 'device-inset';
    const img = new Image();
    img.alt = alt;
    img.src = 'media/doctoral-device.webp';
    chip.append(img);
    return chip;
  };

  // Rounded ribs and reflected ridges from the early Compliance study. The
  // camera looks down the mounting strut; both the island and the contacts
  // are drawn in material coordinates before the entire scene is dithered.
  window.mountHingePrint = bay => {
    const figure = document.createElement('figure');
    figure.className = 'hinge-print';
    figure.innerHTML = '<div class="pc-head"><span class="pc-title">The folding frame</span></div><div class="print-field"><canvas role="img" aria-label="The folded ribs open as the handles move apart. The blue transistor contacts stay together on the upper strut."></canvas></div><figcaption>Transistor contacts in blue · schematic</figcaption>';
    bay.append(figure);
    const field = figure.querySelector('.print-field');
    const canvas = figure.querySelector('canvas');
    const ink = canvas.getContext('2d');
    const mask = document.createElement('canvas');
    const brush = mask.getContext('2d',{willReadFrequently:true});
    const glyphs = '·.:;=+ixX%@';
    const copper = ['#786052','#926c57','#ad7b5c','#c0926b','#d3aa81','#e7c397','#f2daba'];
    const silver = ['#608da7','#74a2bc','#84b8cf','#9cd0e5','#a9dcee','#b7e2f2','#cbebfa'];
    let progress = 0;

    function framePath(side,top,elbow) {
      const path = new Path2D();
      // The valley and four corner flexures retain their radii as the arms
      // unfold. Reflect the upper half about the center for the lower ribs.
      path.moveTo(-side,-top+9);
      path.quadraticCurveTo(-side-1,-top-4,-side+7,-top);
      path.bezierCurveTo(-side+15,-top+1,-10,-elbow-3,-5,-elbow);
      path.quadraticCurveTo(0,-elbow+4,5,-elbow);
      path.bezierCurveTo(11,-elbow-3,side-15,-top+1,side-7,-top);
      path.quadraticCurveTo(side+1,-top-4,side,-top+9);
      path.lineTo(side,top-9);
      path.quadraticCurveTo(side+1,top+4,side-7,top);
      path.bezierCurveTo(side-15,top-1,11,elbow+3,5,elbow);
      path.quadraticCurveTo(0,elbow-4,-5,elbow);
      path.bezierCurveTo(-11,elbow+3,-side+15,top-1,-side+7,top);
      path.quadraticCurveTo(-side-1,top+4,-side,top-9);
      path.closePath();
      return path;
    }

    function draw() {
      const w = field.clientWidth, h = field.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio || 1,2);
      if (canvas.width!==Math.round(w*ratio) || canvas.height!==Math.round(h*ratio)) {
        canvas.width=Math.round(w*ratio); canvas.height=Math.round(h*ratio);
      }
      if (mask.width!==w || mask.height!==h) {mask.width=w;mask.height=h;}
      ink.setTransform(ratio,0,0,ratio,0,0); ink.clearRect(0,0,w,h);
      brush.setTransform(1,0,0,1,0,0); brush.clearRect(0,0,w,h);
      const scale=Math.min(w/209,h/112), side=49+15*progress, top=47+6*progress, elbow=7+44*progress;
      const across=Math.min(w/209,scale*1.26);
      brush.setTransform(-.09*across,.67*scale,across,-.08*scale,w*.5,h*.50);
      const body=framePath(side,top,elbow);
      brush.lineJoin='round'; brush.lineCap='round';
      const pulls=new Path2D();
      for (const sign of [-1,1]) {
        pulls.moveTo(0,sign*(elbow+3)); pulls.lineTo(0,sign*(elbow+43));
      }
      // The narrow bright crest and broad dark edge are sampled together.
      brush.lineWidth=12; brush.strokeStyle='#795d4d'; brush.stroke(body);
      brush.lineWidth=7.7; brush.strokeStyle='#b69c85'; brush.stroke(body);
      brush.lineWidth=6.6; brush.strokeStyle='#b09a86'; brush.stroke(pulls);
      brush.translate(-1,-1);
      brush.lineWidth=2.8; brush.strokeStyle='#edcfac'; brush.stroke(body); brush.stroke(pulls);
      brush.translate(1,1);

      // Enlarged parylene island, one gate and two facing metal contacts. All
      // three share the strut's projection, illumination, grid and depth.
      brush.fillStyle='#b19676'; brush.fillRect(-side-9,-17,20,34);
      brush.fillStyle='#abd5df'; brush.fillRect(-side-7,-14,4,28);
      brush.fillRect(-side+1,-14,7,9); brush.fillRect(-side+1,5,7,9);
      brush.fillRect(-side+3,-6,3,4); brush.fillRect(-side+3,2,3,4);
      const pixels=brush.getImageData(0,0,w,h).data;
      const step=w<360?2.3:2.65, baseline=step*1.22;
      ink.textAlign='center'; ink.textBaseline='middle';
      ink.font='600 '+(step*1.77)+'px Consolas, monospace';
      for (let y=baseline/2;y<h;y+=baseline) for (let x=step/2;x<w;x+=step) {
        const i=4*(Math.floor(y)*w+Math.floor(x)), alpha=pixels[i+3]/255;
        if (alpha<.12) continue;
        const isMetal=pixels[i+2]>pixels[i];
        const sheen=Math.exp(-Math.pow((x/w+.27*y/h-.27-.68*progress)/.12,2));
        const light=Math.max(0,Math.min(1,(pixels[i+1]-67)/170+.21*sheen+.035*Math.sin(x*.13-y*.09)));
        ink.fillStyle=(isMetal?silver:copper)[Math.round(light*6)];
        ink.globalAlpha=alpha;
        ink.fillText(glyphs[Math.round((.15+.85*light)*10)],x,y);
      }
      ink.globalAlpha=1;
    }
    window.followFigureScroll(bay.closest('.reader'),field,t=>{progress=t;draw();});
    new ResizeObserver(draw).observe(field);
    return ()=>{};
  };
})();

;
/* _frame-contours.js */
// Generated by generate_frame_surface.py from the rw2.5 native mesh and its saved displacements.
// Positions in viewBox pixels; principal and hinge-tip frameStrain in percent, states 1 through 10.
window.frameSweep = {
  triangles: [
    [0,2,1],
    [3,1,4],
    [0,1,3],
    [6,4,5],
    [3,4,6],
    [7,5,8],
    [7,6,5],
    [9,7,8],
    [9,8,10],
    [11,2,0],
    [0,448,11],
    [0,3,448],
    [3,6,448],
    [11,12,2],
    [6,449,448],
    [7,449,6],
    [9,449,7],
    [9,10,13],
    [9,13,449],
    [13,10,14],
    [450,448,449],
    [11,451,12],
    [11,448,451],
    [450,451,448],
    [12,451,452],
    [13,14,453],
    [13,453,449],
    [450,449,453],
    [14,454,453],
    [450,453,455],
    [450,455,451],
    [452,451,456],
    [455,456,451],
    [456,457,452],
    [454,458,453],
    [455,453,458],
    [458,454,459],
    [460,456,455],
    [458,460,455],
    [457,456,461],
    [460,461,456],
    [461,462,457],
    [459,463,458],
    [460,458,463],
    [464,460,463],
    [464,461,460],
    [463,459,465],
    [467,462,466],
    [461,466,462],
    [464,466,461],
    [465,468,463],
    [464,463,468],
    [464,468,466],
    [465,469,468],
    [466,470,467],
    [471,467,470],
    [468,469,472],
    [470,466,472],
    [468,472,466],
    [469,473,472],
    [474,472,473],
    [472,474,470],
    [470,475,471],
    [475,470,474],
    [476,471,475],
    [473,477,474],
    [478,474,477],
    [474,478,475],
    [475,479,476],
    [479,475,478],
    [480,476,479],
    [477,481,478],
    [479,482,480],
    [483,478,481],
    [478,483,479],
    [482,479,483],
    [19,480,482],
    [481,15,483],
    [482,18,19],
    [16,483,15],
    [18,482,16],
    [483,16,482],
    [17,19,18],
    [15,20,16],
    [21,17,18],
    [16,20,22],
    [18,16,22],
    [21,18,22],
    [21,23,17],
    [24,22,20],
    [21,25,23],
    [21,22,25],
    [26,22,24],
    [26,25,22],
    [25,27,23],
    [26,24,28],
    [27,25,29],
    [28,29,26],
    [26,29,25],
    [29,30,27],
    [29,28,31],
    [30,29,32],
    [31,32,29],
    [32,33,30],
    [32,31,34],
    [33,32,35],
    [34,35,32],
    [36,33,35],
    [37,35,34],
    [41,35,37],
    [38,36,35],
    [41,38,35],
    [39,36,38],
    [41,37,40],
    [42,41,40],
    [42,484,41],
    [484,38,41],
    [43,39,38],
    [484,43,38],
    [485,43,484],
    [44,39,43],
    [42,45,484],
    [484,45,485],
    [40,46,42],
    [42,46,45],
    [486,485,45],
    [47,44,43],
    [43,485,47],
    [487,47,485],
    [487,485,486],
    [44,47,48],
    [49,45,46],
    [45,49,486],
    [50,49,46],
    [487,486,488],
    [486,49,489],
    [486,489,488],
    [48,47,51],
    [47,487,51],
    [487,488,51],
    [48,51,52],
    [488,490,51],
    [50,53,49],
    [49,53,489],
    [54,53,50],
    [53,491,489],
    [488,492,490],
    [491,492,489],
    [489,492,488],
    [490,492,62],
    [55,52,56],
    [52,51,56],
    [51,490,56],
    [493,56,490],
    [493,490,62],
    [54,57,53],
    [53,57,491],
    [58,57,54],
    [57,494,491],
    [495,491,494],
    [495,492,491],
    [492,59,62],
    [495,59,492],
    [59,60,62],
    [62,60,61],
    [63,62,61],
    [493,62,63],
    [64,55,65],
    [55,56,65],
    [65,56,496],
    [496,493,63],
    [493,496,56],
    [64,65,66],
    [58,67,57],
    [494,57,67],
    [58,68,67],
    [67,497,494],
    [495,77,59],
    [494,77,495],
    [497,77,494],
    [59,69,60],
    [77,69,59],
    [66,70,64],
    [63,61,71],
    [63,71,72],
    [496,63,72],
    [66,65,72],
    [65,496,72],
    [66,73,70],
    [66,72,73],
    [74,75,68],
    [68,75,67],
    [497,67,75],
    [75,88,497],
    [497,88,77],
    [77,76,69],
    [88,76,77],
    [70,73,78],
    [78,73,79],
    [80,72,71],
    [81,72,80],
    [73,72,81],
    [73,81,79],
    [82,83,74],
    [74,83,75],
    [84,82,85],
    [84,83,82],
    [75,87,88],
    [83,87,75],
    [88,86,76],
    [87,86,88],
    [78,79,89],
    [79,90,89],
    [498,90,79],
    [79,81,498],
    [81,80,91],
    [498,81,91],
    [85,92,93],
    [84,85,93],
    [84,499,83],
    [84,93,499],
    [83,499,87],
    [87,94,86],
    [499,94,87],
    [89,90,95],
    [90,96,95],
    [498,91,98],
    [90,98,96],
    [498,98,90],
    [98,91,97],
    [99,100,92],
    [93,92,100],
    [499,102,94],
    [499,93,102],
    [93,100,102],
    [102,101,94],
    [103,95,96],
    [96,110,103],
    [98,97,104],
    [96,98,104],
    [110,96,104],
    [104,97,105],
    [100,99,106],
    [106,99,107],
    [101,102,109],
    [106,109,100],
    [100,109,102],
    [109,108,101],
    [110,111,103],
    [110,114,111],
    [110,104,114],
    [105,500,104],
    [114,104,500],
    [500,105,501],
    [106,107,113],
    [106,113,109],
    [113,107,112],
    [108,109,502],
    [113,502,109],
    [502,503,108],
    [114,115,111],
    [115,114,116],
    [500,116,114],
    [501,504,500],
    [116,500,504],
    [504,501,505],
    [112,117,113],
    [502,113,117],
    [117,112,118],
    [503,502,506],
    [117,506,502],
    [506,507,503],
    [116,119,115],
    [120,119,116],
    [504,120,116],
    [505,508,504],
    [504,508,120],
    [505,509,508],
    [118,121,117],
    [506,117,121],
    [121,118,122],
    [121,122,123],
    [507,506,510],
    [506,121,510],
    [510,121,123],
    [510,511,507],
    [120,124,119],
    [120,126,124],
    [508,126,120],
    [512,508,509],
    [508,512,126],
    [509,513,512],
    [125,123,122],
    [514,123,125],
    [510,515,511],
    [514,515,123],
    [123,515,510],
    [516,511,515],
    [127,124,126],
    [126,517,127],
    [517,126,512],
    [518,512,513],
    [512,518,517],
    [513,519,518],
    [514,125,520],
    [514,520,521],
    [514,521,515],
    [515,522,516],
    [521,522,515],
    [523,516,522],
    [524,127,517],
    [517,525,524],
    [525,517,518],
    [526,518,519],
    [518,526,525],
    [519,527,526],
    [520,528,521],
    [529,521,528],
    [521,529,522],
    [522,530,523],
    [530,522,529],
    [531,523,530],
    [532,524,525],
    [525,533,532],
    [533,525,526],
    [527,135,534],
    [534,526,527],
    [526,534,533],
    [528,535,529],
    [536,529,535],
    [529,536,530],
    [128,531,537],
    [530,537,531],
    [537,530,536],
    [129,128,537],
    [129,130,128],
    [131,130,129],
    [538,532,533],
    [134,534,135],
    [533,539,538],
    [539,533,534],
    [534,134,539],
    [135,133,134],
    [132,134,133],
    [535,540,536],
    [536,540,541],
    [131,129,541],
    [129,537,541],
    [537,536,541],
    [131,541,137],
    [131,136,130],
    [131,137,136],
    [542,538,539],
    [539,543,542],
    [132,543,134],
    [543,539,134],
    [132,139,543],
    [138,132,133],
    [132,138,139],
    [540,544,541],
    [143,541,544],
    [137,541,143],
    [137,140,136],
    [137,143,140],
    [545,542,543],
    [142,545,543],
    [139,142,543],
    [141,139,138],
    [139,141,142],
    [143,544,546],
    [147,143,546],
    [144,140,143],
    [144,143,147],
    [545,142,547],
    [145,142,141],
    [142,145,547],
    [146,547,145],
    [147,546,151],
    [147,148,144],
    [148,147,151],
    [146,150,547],
    [146,145,149],
    [146,149,150],
    [153,152,151],
    [148,151,152],
    [154,152,153],
    [156,150,155],
    [149,155,150],
    [157,156,155],
    [157,158,156],
    [154,153,159],
    [154,160,152],
    [154,159,160],
    [157,155,161],
    [157,161,158],
    [158,161,162],
    [159,163,160],
    [164,163,167],
    [164,160,163],
    [165,162,161],
    [165,166,162],
    [168,167,169],
    [168,164,167],
    [170,166,165],
    [170,171,166],
    [172,168,169],
    [173,172,169],
    [174,171,175],
    [175,171,170],
    [176,172,173],
    [177,176,173],
    [176,178,172],
    [179,174,175],
    [180,174,179],
    [179,175,181],
    [180,182,186],
    [179,181,182],
    [179,182,180],
    [177,183,184],
    [176,177,184],
    [176,184,178],
    [178,184,185],
    [192,184,183],
    [192,183,191],
    [187,186,182],
    [186,187,188],
    [181,189,182],
    [190,182,189],
    [187,182,190],
    [185,193,194],
    [184,193,185],
    [192,193,184],
    [192,191,195],
    [195,193,192],
    [196,194,193],
    [191,197,195],
    [187,198,188],
    [187,190,198],
    [199,188,198],
    [189,200,190],
    [201,190,200],
    [190,201,198],
    [196,202,194],
    [196,548,202],
    [195,197,549],
    [195,549,193],
    [196,549,548],
    [196,193,549],
    [197,550,549],
    [551,198,201],
    [199,198,552],
    [551,552,198],
    [201,200,203],
    [201,203,553],
    [551,201,553],
    [548,554,202],
    [548,555,554],
    [556,549,550],
    [549,556,548],
    [555,548,556],
    [556,550,557],
    [558,552,551],
    [551,553,558],
    [559,552,558],
    [560,553,203],
    [553,560,561],
    [558,553,561],
    [555,562,554],
    [555,563,562],
    [564,556,557],
    [563,555,564],
    [556,564,555],
    [564,557,565],
    [566,559,558],
    [558,561,566],
    [559,566,567],
    [561,560,568],
    [568,569,561],
    [566,561,569],
    [563,204,562],
    [206,204,563],
    [565,570,564],
    [206,563,570],
    [563,564,570],
    [565,571,570],
    [572,567,566],
    [569,572,566],
    [567,572,573],
    [569,568,208],
    [208,209,569],
    [209,572,569],
    [572,575,573],
    [209,575,572],
    [579,575,209],
    [573,575,574],
    [204,206,205],
    [576,205,206],
    [571,577,570],
    [206,570,577],
    [576,206,577],
    [571,578,577],
    [208,207,209],
    [579,209,207],
    [580,575,579],
    [579,207,210],
    [579,210,580],
    [213,210,207],
    [581,574,575],
    [580,581,575],
    [582,574,581],
    [211,205,212],
    [576,212,205],
    [576,584,212],
    [584,576,577],
    [583,211,585],
    [212,585,211],
    [586,583,585],
    [586,587,583],
    [588,577,578],
    [584,577,588],
    [588,578,589],
    [580,590,581],
    [580,210,590],
    [213,591,592],
    [210,213,592],
    [210,592,590],
    [594,593,591],
    [593,592,591],
    [595,215,596],
    [592,608,590],
    [592,593,608],
    [597,582,581],
    [581,590,597],
    [597,598,582],
    [212,600,585],
    [584,600,212],
    [584,588,600],
    [601,585,600],
    [586,585,602],
    [601,602,585],
    [587,603,599],
    [586,603,587],
    [586,602,603],
    [589,604,588],
    [588,604,600],
    [604,589,605],
    [597,590,607],
    [608,607,590],
    [595,606,594],
    [606,593,594],
    [596,606,595],
    [606,609,593],
    [593,609,608],
    [215,214,216],
    [596,215,216],
    [596,610,606],
    [596,216,610],
    [609,606,610],
    [611,607,608],
    [609,611,608],
    [597,612,598],
    [607,612,597],
    [613,598,612],
    [217,219,218],
    [217,599,219],
    [599,603,219],
    [614,603,602],
    [615,600,604],
    [601,600,615],
    [601,615,616],
    [614,602,616],
    [601,616,602],
    [614,617,603],
    [617,219,603],
    [605,618,604],
    [615,604,618],
    [618,605,619],
    [221,218,219],
    [218,221,220],
    [607,620,612],
    [611,620,607],
    [222,223,214],
    [222,621,223],
    [216,214,223],
    [622,609,610],
    [622,611,609],
    [623,216,223],
    [216,623,610],
    [624,610,623],
    [622,610,624],
    [611,625,620],
    [622,625,611],
    [622,624,625],
    [640,223,621],
    [223,640,623],
    [621,227,640],
    [612,626,613],
    [626,612,620],
    [627,613,626],
    [614,628,617],
    [628,614,616],
    [221,219,629],
    [617,629,219],
    [630,615,618],
    [630,616,615],
    [631,616,630],
    [628,616,631],
    [629,617,632],
    [628,632,617],
    [628,631,632],
    [619,633,618],
    [630,618,633],
    [633,619,634],
    [636,221,629],
    [635,220,637],
    [637,220,221],
    [636,637,221],
    [224,635,225],
    [637,225,635],
    [636,629,638],
    [638,629,632],
    [224,225,226],
    [620,639,626],
    [639,620,625],
    [641,623,640],
    [641,642,623],
    [642,624,623],
    [643,624,642],
    [643,625,624],
    [639,625,644],
    [643,644,625],
    [640,227,229],
    [641,640,229],
    [227,228,229],
    [641,229,645],
    [641,645,642],
    [626,646,627],
    [646,626,639],
    [646,647,627],
    [633,648,630],
    [631,630,648],
    [648,649,631],
    [631,649,632],
    [638,632,650],
    [650,632,649],
    [634,651,633],
    [648,633,651],
    [651,634,652],
    [225,637,653],
    [636,653,637],
    [636,638,653],
    [230,226,225],
    [225,653,230],
    [638,654,653],
    [650,654,638],
    [231,226,230],
    [655,231,230],
    [639,656,646],
    [656,639,644],
    [642,645,657],
    [642,657,643],
    [643,657,644],
    [656,644,658],
    [657,658,644],
    [232,233,228],
    [229,228,233],
    [229,233,645],
    [659,645,233],
    [645,659,657],
    [647,646,660],
    [656,660,646],
    [660,661,647],
    [662,648,651],
    [649,648,662],
    [649,662,663],
    [650,649,663],
    [650,663,654],
    [664,651,652],
    [651,664,662],
    [664,652,665],
    [655,230,666],
    [230,653,666],
    [654,666,653],
    [667,666,654],
    [667,654,663],
    [655,666,668],
    [655,669,231],
    [655,668,669],
    [232,670,233],
    [656,671,660],
    [658,671,656],
    [672,657,659],
    [672,658,657],
    [658,673,671],
    [672,673,658],
    [674,672,659],
    [672,674,673],
    [674,659,675],
    [659,233,675],
    [670,675,233],
    [661,660,676],
    [660,671,676],
    [676,677,661],
    [678,662,664],
    [662,678,663],
    [679,663,678],
    [667,663,679],
    [665,680,664],
    [664,680,678],
    [680,665,681],
    [668,666,682],
    [667,682,666],
    [667,679,682],
    [683,668,682],
    [668,684,669],
    [683,684,668],
    [674,675,685],
    [674,685,673],
    [689,673,685],
    [687,685,675],
    [686,675,670],
    [687,675,686],
    [676,671,688],
    [673,688,671],
    [689,688,673],
    [676,690,677],
    [688,690,676],
    [677,690,691],
    [680,692,678],
    [679,678,692],
    [693,682,679],
    [693,679,692],
    [681,694,680],
    [692,680,694],
    [694,681,695],
    [683,682,696],
    [693,696,682],
    [683,697,684],
    [683,696,697],
    [688,698,690],
    [689,698,688],
    [687,699,685],
    [689,699,698],
    [685,699,689],
    [687,686,700],
    [687,700,699],
    [691,690,701],
    [690,698,701],
    [702,701,698],
    [701,703,691],
    [692,694,704],
    [693,692,704],
    [693,704,696],
    [695,705,694],
    [705,704,694],
    [706,705,695],
    [236,696,704],
    [697,696,235],
    [236,235,696],
    [238,698,699],
    [702,698,238],
    [700,237,699],
    [238,699,237],
    [707,702,238],
    [701,708,703],
    [702,708,701],
    [707,708,702],
    [709,703,708],
    [236,704,710],
    [705,710,704],
    [706,711,705],
    [711,710,705],
    [711,706,712],
    [235,236,234],
    [236,710,234],
    [707,243,708],
    [237,239,238],
    [707,238,239],
    [707,239,243],
    [713,709,708],
    [243,713,708],
    [714,709,713],
    [240,234,710],
    [710,711,240],
    [711,712,715],
    [715,240,711],
    [715,712,716],
    [241,234,240],
    [243,717,713],
    [242,243,239],
    [243,242,717],
    [713,718,714],
    [717,718,713],
    [719,714,718],
    [241,240,720],
    [240,715,720],
    [716,721,715],
    [721,720,715],
    [721,716,722],
    [720,723,241],
    [717,724,718],
    [717,242,725],
    [724,717,725],
    [726,719,718],
    [718,724,726],
    [726,727,719],
    [728,723,720],
    [720,721,728],
    [722,729,721],
    [729,728,721],
    [729,722,730],
    [728,731,723],
    [732,726,724],
    [724,725,733],
    [732,724,733],
    [734,727,726],
    [726,732,734],
    [734,246,727],
    [735,731,728],
    [728,729,735],
    [736,729,730],
    [736,735,729],
    [736,730,250],
    [731,735,252],
    [244,734,732],
    [733,245,732],
    [244,732,245],
    [247,246,734],
    [247,734,244],
    [246,247,248],
    [249,248,247],
    [253,252,735],
    [253,735,736],
    [251,254,250],
    [254,736,250],
    [254,253,736],
    [255,252,253],
    [257,247,244],
    [249,247,257],
    [245,256,244],
    [257,244,256],
    [264,249,257],
    [248,249,258],
    [249,264,258],
    [259,254,251],
    [259,251,260],
    [261,255,253],
    [261,253,254],
    [259,261,254],
    [259,260,267],
    [259,267,261],
    [262,255,261],
    [261,267,262],
    [260,268,267],
    [265,258,264],
    [263,257,256],
    [264,257,263],
    [264,263,265],
    [266,258,265],
    [270,267,268],
    [269,262,267],
    [270,269,267],
    [268,271,270],
    [273,266,265],
    [272,265,263],
    [265,272,273],
    [266,273,274],
    [270,275,269],
    [270,271,275],
    [271,276,275],
    [273,272,277],
    [273,277,274],
    [274,277,278],
    [275,276,279],
    [279,276,280],
    [277,281,278],
    [281,282,278],
    [279,280,283],
    [283,280,284],
    [281,285,282],
    [285,286,282],
    [283,284,287],
    [288,287,284],
    [289,287,288],
    [285,290,286],
    [291,286,290],
    [292,291,290],
    [289,293,287],
    [289,288,294],
    [289,294,293],
    [292,290,295],
    [292,296,291],
    [292,295,296],
    [294,297,293],
    [298,293,297],
    [296,295,300],
    [299,300,295],
    [301,298,297],
    [301,302,298],
    [301,297,737],
    [301,737,302],
    [299,303,300],
    [303,299,304],
    [303,738,300],
    [305,302,306],
    [302,737,306],
    [307,305,306],
    [739,306,737],
    [304,308,309],
    [304,309,303],
    [303,309,738],
    [310,309,308],
    [309,740,738],
    [310,308,311],
    [312,310,311],
    [307,313,305],
    [314,313,307],
    [306,739,741],
    [307,306,741],
    [307,741,314],
    [739,742,741],
    [743,740,744],
    [309,744,740],
    [310,744,309],
    [310,312,744],
    [312,316,744],
    [312,311,315],
    [312,315,316],
    [313,314,317],
    [314,318,317],
    [314,741,318],
    [745,741,742],
    [741,745,318],
    [742,746,745],
    [747,743,748],
    [744,748,743],
    [316,749,744],
    [749,748,744],
    [316,315,319],
    [316,319,749],
    [320,317,318],
    [318,750,320],
    [750,318,745],
    [751,745,746],
    [745,751,750],
    [746,752,751],
    [753,747,754],
    [748,754,747],
    [749,755,748],
    [754,748,755],
    [319,756,749],
    [749,756,755],
    [757,320,750],
    [750,758,757],
    [758,750,751],
    [759,751,752],
    [751,759,758],
    [752,760,759],
    [761,753,762],
    [754,762,753],
    [763,322,761],
    [763,761,762],
    [762,754,764],
    [755,764,754],
    [756,765,755],
    [764,755,765],
    [766,757,758],
    [758,767,766],
    [767,758,759],
    [768,759,760],
    [759,768,767],
    [760,321,768],
    [322,323,324],
    [763,323,322],
    [762,764,769],
    [763,769,323],
    [763,762,769],
    [765,770,764],
    [769,764,770],
    [771,766,767],
    [767,772,771],
    [772,767,768],
    [325,768,321],
    [768,325,772],
    [321,326,325],
    [328,327,324],
    [328,324,323],
    [323,773,328],
    [323,769,773],
    [770,774,769],
    [773,769,774],
    [772,775,771],
    [775,772,776],
    [776,772,325],
    [329,325,326],
    [776,325,329],
    [329,326,330],
    [331,332,327],
    [327,328,331],
    [328,773,777],
    [777,331,328],
    [773,774,778],
    [778,777,773],
    [776,779,775],
    [779,776,780],
    [780,776,329],
    [329,330,333],
    [780,329,333],
    [333,330,334],
    [336,335,332],
    [336,332,331],
    [781,336,331],
    [331,777,781],
    [777,778,782],
    [782,781,777],
    [780,783,779],
    [783,780,784],
    [333,784,780],
    [339,333,334],
    [784,333,339],
    [339,334,338],
    [337,339,338],
    [341,340,335],
    [341,335,336],
    [344,340,341],
    [336,781,343],
    [341,336,343],
    [781,782,342],
    [343,781,342],
    [344,345,340],
    [784,346,783],
    [346,784,347],
    [337,347,339],
    [339,347,784],
    [337,349,347],
    [337,338,348],
    [349,337,348],
    [345,344,350],
    [344,357,350],
    [344,341,357],
    [341,343,357],
    [343,342,351],
    [357,343,351],
    [352,345,350],
    [353,352,350],
    [347,354,346],
    [362,354,347],
    [349,362,347],
    [356,362,349],
    [348,355,349],
    [356,349,355],
    [350,357,785],
    [353,350,785],
    [351,358,357],
    [785,357,358],
    [353,359,352],
    [359,353,360],
    [353,785,360],
    [786,362,356],
    [362,361,354],
    [786,361,362],
    [786,356,363],
    [364,356,355],
    [363,356,364],
    [785,358,365],
    [360,785,365],
    [365,358,366],
    [359,360,367],
    [367,360,368],
    [360,365,368],
    [786,369,361],
    [786,363,369],
    [369,370,361],
    [372,369,363],
    [371,363,364],
    [371,372,363],
    [365,366,373],
    [368,365,373],
    [373,366,374],
    [367,368,376],
    [787,368,373],
    [376,368,377],
    [787,377,368],
    [370,378,375],
    [369,378,370],
    [372,378,369],
    [379,378,372],
    [380,372,371],
    [379,372,380],
    [381,375,378],
    [373,374,383],
    [787,373,383],
    [383,374,382],
    [381,384,375],
    [385,376,377],
    [377,787,788],
    [787,383,788],
    [385,377,386],
    [788,386,377],
    [788,383,789],
    [791,381,378],
    [791,790,381],
    [379,387,378],
    [387,791,378],
    [379,380,388],
    [388,387,379],
    [391,389,384],
    [381,391,384],
    [790,391,381],
    [390,382,389],
    [383,382,390],
    [390,389,391],
    [789,383,390],
    [385,386,392],
    [392,386,393],
    [393,386,792],
    [386,788,792],
    [789,792,788],
    [793,390,391],
    [789,390,793],
    [792,789,793],
    [794,793,391],
    [790,794,391],
    [387,399,791],
    [790,399,794],
    [790,791,399],
    [388,394,387],
    [394,399,387],
    [392,393,395],
    [395,393,396],
    [396,393,795],
    [393,792,795],
    [795,792,793],
    [796,793,794],
    [796,797,793],
    [795,793,797],
    [798,797,796],
    [398,794,399],
    [796,794,398],
    [796,398,798],
    [394,397,399],
    [397,398,399],
    [395,396,400],
    [396,401,400],
    [396,795,401],
    [795,797,401],
    [799,401,797],
    [798,800,797],
    [799,797,800],
    [798,398,402],
    [798,402,800],
    [403,398,397],
    [403,402,398],
    [401,404,400],
    [799,404,401],
    [405,400,404],
    [799,801,404],
    [799,800,801],
    [406,800,402],
    [800,406,801],
    [407,402,403],
    [402,407,406],
    [404,408,405],
    [404,801,408],
    [405,408,409],
    [801,406,411],
    [801,411,408],
    [407,410,406],
    [406,410,411],
    [409,413,412],
    [408,413,409],
    [408,411,413],
    [410,414,411],
    [411,414,413],
    [416,415,412],
    [412,413,416],
    [414,417,413],
    [417,416,413],
    [419,418,415],
    [415,416,419],
    [416,417,420],
    [420,419,416],
    [418,419,421],
    [421,422,418],
    [421,419,428],
    [419,420,423],
    [423,428,419],
    [422,425,424],
    [421,425,422],
    [421,428,425],
    [427,425,428],
    [428,423,426],
    [427,428,426],
    [429,424,430],
    [430,424,425],
    [432,430,425],
    [427,432,425],
    [427,426,431],
    [427,431,432],
    [802,429,803],
    [430,803,429],
    [432,804,430],
    [803,430,804],
    [431,433,432],
    [804,432,433],
    [805,802,806],
    [803,806,802],
    [806,803,807],
    [804,807,803],
    [433,808,804],
    [807,804,808],
    [809,805,810],
    [806,810,805],
    [807,811,806],
    [810,806,811],
    [808,812,807],
    [811,807,812],
    [813,809,814],
    [810,814,809],
    [816,813,815],
    [815,813,814],
    [814,810,817],
    [811,817,810],
    [812,818,811],
    [817,811,818],
    [819,820,816],
    [819,816,815],
    [821,819,815],
    [817,822,814],
    [815,814,822],
    [821,815,822],
    [818,823,817],
    [822,817,823],
    [434,436,435],
    [825,824,820],
    [820,819,825],
    [824,826,436],
    [826,824,825],
    [827,825,819],
    [821,827,819],
    [821,822,828],
    [821,828,827],
    [823,829,822],
    [828,822,829],
    [434,435,437],
    [826,830,436],
    [435,436,830],
    [438,437,435],
    [435,830,438],
    [826,831,830],
    [826,825,831],
    [825,827,831],
    [827,828,832],
    [832,831,827],
    [828,829,833],
    [833,832,828],
    [437,438,440],
    [439,440,438],
    [439,438,834],
    [438,830,834],
    [830,831,834],
    [831,832,443],
    [443,834,831],
    [832,833,835],
    [835,443,832],
    [441,439,834],
    [439,442,440],
    [439,441,442],
    [441,834,444],
    [444,834,443],
    [445,443,835],
    [444,443,445],
    [441,446,442],
    [441,444,446],
    [447,446,444],
    [447,444,445]
  ],
  boundary: [
    [1,2,12,452,457,462,467,471,476,480,19,17,23,27,30,33,36,39,44,48,52,55,64,70,78,89,95,103,111,115,119,124,127,524,532,538,542,545,547,150,156,158,162,166,171,174,180,186,188,199,552,559,567,573,574,582,598,613,627,647,661,677,691,703,709,714,719,727,246,248,258,266,274,278,282,286,291,296,300,738,740,743,747,753,761,322,324,327,332,335,340,345,352,359,367,376,385,392,395,400,405,409,412,415,418,422,424,429,802,805,809,813,816,820,824,436,434,437,440,442,446,447,445,835,833,829,823,818,812,808,433,431,426,423,420,417,414,410,407,403,397,394,388,380,371,364,355,348,338,334,330,326,321,760,752,746,742,739,737,297,294,288,284,280,276,271,268,260,251,250,730,722,716,712,706,695,681,665,652,634,619,605,589,578,571,565,557,550,197,191,183,177,173,169,167,163,159,153,151,546,544,540,535,528,520,125,122,118,112,107,99,92,85,82,74,68,58,54,50,46,40,37,34,31,28,24,20,15,481,477,473,469,465,459,454,14,10,8,5,4],
    [60,61,71,80,91,97,105,501,505,509,513,519,527,135,133,138,141,145,149,155,161,165,170,175,181,189,200,203,560,568,208,207,213,591,594,595,215,214,222,621,227,228,232,670,686,700,237,239,242,725,733,245,256,263,272,277,281,285,290,295,299,304,308,311,315,319,756,765,770,774,778,782,342,351,358,366,374,382,389,384,375,370,361,354,346,783,779,775,771,766,757,320,317,313,305,302,298,293,287,283,279,275,269,262,255,252,731,723,241,234,235,697,684,669,231,226,224,635,220,218,217,599,587,583,211,205,204,562,554,202,194,185,178,172,168,164,160,152,148,144,140,136,130,128,531,523,516,511,507,503,108,101,94,86,76,69]
  ],
  positions: [
    [[500.71,180.38],[505.19,181.59],[500.39,185.41],[502.77,177.38],[507.84,176.06],[507.84,169.94],[502.72,173.09],[502.79,168.55],[505.19,164.41],[500.58,165.55],[500.39,160.59],[497.14,181.61],[494.42,186.77],[497.2,164.52],[494.42,159.23],[421.19,159.23],[418.02,168.51],[411.12,186.25],[414.68,177.07],[421.19,186.77],[411.12,159.75],[406.35,178.95],[406.74,170.41],[401.16,184.69],[401.16,161.31],[398.35,176.53],[397.6,168.85],[391.42,182.12],[391.42,163.88],[388.38,172.8],[381.41,179.49],[381.41,166.51],[378.07,173.07],[372.97,178.13],[372.97,167.87],[369.98,172.78],[367.4,177.64],[367.4,168.36],[365.26,174.48],[363.87,177.49],[363.87,168.51],[365.41,171.13],[363.04,170.56],[362.6,175.28],[361.64,177.47],[361.38,171.16],[361.64,168.53],[360.75,175.8],[360.14,177.81],[359.91,170.08],[360.14,168.19],[358.41,176.64],[358.94,178.78],[358.3,168.76],[358.94,167.22],[358.28,180.17],[356.68,178.81],[357.37,167.06],[358.28,165.83],[350.58,169.94],[344.8,173.0],[346.34,180.36],[351.07,176.13],[352.08,181.22],[358.29,181.71],[356.86,181.3],[357.74,183.05],[356.76,165.06],[358.29,164.29],[346.34,165.64],[358.98,183.09],[349.81,185.6],[355.41,184.03],[358.24,184.73],[358.98,162.91],[356.87,162.55],[349.81,160.4],[352.27,165.3],[360.2,184.03],[360.26,185.92],[354.06,188.94],[357.44,187.11],[360.2,161.97],[358.86,160.74],[360.63,160.61],[361.71,161.65],[354.06,157.06],[356.79,159.13],[353.8,161.31],[361.71,184.35],[362.49,186.92],[358.21,191.53],[363.88,161.65],[362.36,159.58],[358.21,154.47],[363.88,184.35],[365.73,187.82],[362.3,194.56],[362.94,190.44],[367.28,161.5],[365.65,158.31],[362.3,151.44],[362.64,155.75],[367.28,184.5],[368.17,192.85],[367.48,199.2],[369.53,158.0],[372.57,160.89],[367.48,146.8],[367.91,153.17],[369.68,188.23],[372.57,185.11],[380.52,159.06],[374.64,155.03],[374.6,190.96],[380.52,186.94],[381.88,195.11],[381.87,151.01],[389.88,155.4],[389.88,190.6],[389.71,199.78],[390.03,146.01],[398.6,150.2],[398.3,139.19],[398.6,195.8],[406.35,143.64],[397.57,206.0],[406.35,202.36],[415.7,98.58],[422.62,101.24],[422.46,94.27],[427.02,98.44],[427.77,246.63],[422.46,251.73],[422.98,243.06],[415.7,247.42],[428.94,93.14],[431.96,98.35],[428.94,252.86],[432.47,247.43],[435.02,94.19],[435.02,251.81],[438.18,245.3],[439.37,101.31],[441.72,94.8],[441.72,251.2],[447.96,249.87],[445.86,97.08],[447.91,92.17],[447.91,253.83],[453.87,249.87],[453.87,96.13],[452.12,86.92],[458.85,88.66],[455.84,83.88],[452.12,259.08],[458.85,257.34],[455.82,262.06],[460.24,265.38],[460.24,80.62],[453.33,80.3],[453.33,265.7],[458.16,273.85],[458.16,72.15],[451.26,73.9],[451.26,272.1],[452.31,281.07],[452.31,64.93],[446.41,69.24],[444.68,61.18],[446.41,276.76],[444.68,284.82],[439.93,67.43],[437.19,60.69],[437.19,285.31],[439.93,278.57],[434.21,64.65],[432.7,60.53],[433.37,68.92],[434.17,281.39],[432.7,285.47],[433.37,277.08],[429.09,280.5],[428.47,59.04],[428.85,65.5],[428.29,73.33],[428.47,286.96],[424.57,282.72],[422.7,289.2],[428.29,272.67],[422.97,276.08],[422.7,56.8],[424.4,62.08],[421.29,68.55],[422.27,78.82],[419.76,61.63],[415.12,73.32],[416.08,55.95],[415.73,282.0],[416.08,290.04],[422.27,267.18],[415.22,272.64],[413.22,81.2],[413.22,264.8],[382.62,81.2],[373.83,82.95],[378.35,73.22],[373.83,263.05],[382.62,264.8],[377.84,272.29],[364.59,266.28],[366.39,87.92],[364.38,79.22],[366.39,258.08],[335.67,229.83],[343.11,234.8],[334.93,239.32],[343.11,111.2],[335.67,116.17],[338.0,104.99],[326.88,117.92],[329.57,107.73],[326.88,228.08],[326.61,234.09],[313.12,117.92],[313.52,111.5],[304.33,116.17],[313.12,228.08],[304.33,229.83],[310.72,238.16],[304.59,106.89],[296.89,111.2],[296.89,234.8],[302.07,241.1],[266.17,82.95],[273.61,87.92],[276.42,80.54],[273.61,258.08],[275.87,266.32],[266.17,263.05],[262.76,73.11],[257.38,81.2],[257.38,264.8],[262.02,272.54],[224.62,274.53],[226.78,264.8],[223.92,290.04],[221.99,283.15],[217.3,289.2],[216.94,282.72],[223.92,55.96],[217.3,56.8],[226.78,81.2],[224.24,71.6],[221.3,63.02],[217.73,78.82],[217.73,267.18],[218.51,276.76],[211.53,286.96],[215.51,62.58],[211.53,59.04],[217.02,69.58],[211.71,73.33],[211.71,272.67],[213.81,279.99],[209.59,280.21],[207.3,285.47],[211.34,65.2],[207.3,60.53],[206.63,68.92],[205.87,64.58],[202.81,60.69],[206.63,277.08],[205.56,281.25],[202.81,285.31],[200.07,67.43],[195.32,61.18],[200.07,278.57],[195.32,284.82],[193.59,69.24],[187.69,64.93],[193.59,276.76],[187.69,281.07],[188.74,73.9],[181.84,72.15],[188.74,272.1],[181.84,273.85],[186.67,80.3],[179.76,80.62],[184.2,84.08],[186.67,265.7],[179.76,265.38],[184.19,261.93],[187.88,86.92],[181.15,88.66],[187.88,259.08],[181.15,257.34],[186.13,96.13],[192.09,92.17],[192.09,253.83],[186.13,249.87],[192.05,96.14],[198.28,94.8],[194.4,248.71],[198.28,251.2],[204.98,94.19],[202.18,100.52],[207.73,98.2],[204.98,251.81],[200.98,245.06],[208.15,247.65],[211.06,252.86],[213.03,247.58],[211.06,93.14],[212.35,98.72],[217.54,251.73],[217.43,244.72],[217.54,94.27],[217.28,102.59],[224.3,247.42],[224.3,98.58],[233.65,143.64],[233.65,202.36],[242.62,206.3],[241.4,195.8],[242.99,139.46],[241.4,150.2],[250.12,190.6],[250.38,199.99],[250.5,146.11],[250.12,155.4],[258.54,194.76],[259.48,186.94],[258.37,150.99],[259.48,159.06],[267.43,185.11],[265.51,191.26],[270.33,157.79],[267.43,160.89],[265.4,155.05],[272.72,184.5],[271.33,188.75],[272.52,199.2],[271.62,193.8],[274.83,186.57],[276.12,184.35],[272.52,146.8],[271.85,153.11],[272.72,161.5],[274.3,158.18],[277.39,186.33],[277.7,194.56],[278.29,184.35],[279.27,185.36],[277.7,151.44],[276.12,161.65],[277.5,159.16],[276.36,190.2],[281.79,191.53],[279.8,184.03],[281.1,185.25],[281.79,154.47],[277.07,155.52],[279.81,160.06],[278.29,161.65],[283.4,186.95],[285.94,188.94],[281.02,183.09],[283.11,183.43],[282.7,158.61],[285.94,157.06],[279.8,161.97],[281.79,161.22],[286.35,184.56],[290.19,185.6],[290.19,160.4],[281.71,181.71],[283.25,180.9],[284.7,161.94],[282.27,162.95],[281.02,162.91],[287.99,164.9],[293.66,180.36],[288.1,180.55],[293.66,165.64],[281.72,180.17],[282.59,178.95],[283.14,164.62],[281.71,164.29],[295.2,173.0],[289.12,175.53],[288.49,170.05],[281.06,178.78],[281.44,177.53],[281.72,165.83],[279.86,177.81],[280.1,176.54],[281.06,167.22],[281.66,169.24],[283.3,167.13],[278.36,177.47],[279.21,175.26],[279.43,169.83],[279.86,168.19],[277.2,175.06],[276.13,177.49],[277.48,170.58],[278.36,168.53],[274.61,174.61],[272.6,177.64],[276.13,168.51],[274.66,171.35],[267.03,178.13],[270.06,173.01],[272.6,168.36],[258.59,179.49],[261.88,173.01],[267.03,167.87],[248.58,182.12],[251.88,172.63],[258.59,166.51],[242.59,177.05],[238.84,184.69],[248.58,163.88],[228.88,186.25],[233.14,175.49],[238.84,161.31],[233.42,167.02],[241.61,169.42],[218.81,186.77],[222.34,177.09],[228.88,159.75],[225.59,168.92],[218.81,159.23],[139.61,185.41],[141.36,181.68],[145.58,186.77],[134.81,181.59],[139.1,176.9],[136.9,172.59],[132.16,176.06],[137.77,168.84],[132.16,169.94],[148.57,166.16],[141.73,165.02],[145.58,159.23],[134.81,164.41],[139.61,160.59],[497.59,176.12],[497.47,169.74],[493.07,172.82],[491.01,179.71],[487.11,186.77],[491.2,166.26],[487.11,159.23],[486.57,172.79],[482.52,179.77],[478.59,186.77],[482.9,166.04],[478.59,159.23],[478.76,172.65],[473.94,179.56],[469.37,186.77],[474.54,165.81],[472.07,172.21],[469.37,159.23],[464.46,177.01],[459.74,186.77],[465.81,166.97],[459.74,159.23],[453.38,177.4],[450.1,186.77],[456.66,168.69],[450.1,159.23],[446.8,168.53],[443.7,177.49],[440.46,186.77],[440.46,159.23],[437.25,168.52],[434.03,177.42],[430.83,186.77],[430.83,159.23],[424.63,177.5],[427.66,168.48],[363.1,172.88],[361.25,173.74],[359.53,172.4],[359.63,174.42],[357.55,173.96],[357.77,171.17],[355.48,175.68],[356.34,169.12],[354.44,171.96],[354.37,178.31],[355.49,166.53],[354.09,168.74],[355.03,180.74],[355.28,164.29],[360.37,188.02],[360.03,158.5],[374.67,197.85],[373.93,205.64],[374.48,148.48],[373.93,140.36],[381.79,203.4],[380.82,212.53],[381.81,142.52],[380.82,133.47],[388.98,209.38],[387.9,219.61],[389.64,135.46],[387.9,126.39],[396.04,216.54],[395.04,226.75],[405.45,135.63],[399.11,129.28],[395.04,119.25],[404.75,213.04],[403.03,223.58],[402.13,233.84],[413.29,136.7],[409.62,128.08],[405.9,120.74],[402.13,112.16],[413.29,209.3],[411.56,219.65],[409.98,230.3],[409.04,240.75],[420.23,129.76],[416.36,121.38],[413.43,113.89],[409.04,105.25],[420.23,216.24],[418.38,227.14],[416.87,237.9],[427.17,122.82],[423.32,114.79],[419.3,107.59],[427.17,223.18],[425.42,233.41],[434.11,115.88],[429.5,106.06],[434.11,230.12],[431.16,240.01],[440.86,109.13],[440.86,236.87],[447.28,102.71],[447.28,243.29],[407.53,73.38],[412.64,64.54],[406.78,55.95],[408.73,278.68],[406.78,290.04],[406.05,273.12],[403.36,81.2],[397.64,72.98],[402.35,64.33],[396.6,55.95],[401.05,280.22],[396.6,290.04],[403.36,264.8],[397.29,272.5],[392.99,81.2],[387.86,72.82],[392.24,64.08],[386.38,55.95],[391.72,280.47],[386.38,290.04],[392.99,264.8],[387.35,272.97],[381.99,64.73],[376.17,55.95],[381.72,281.1],[376.17,290.04],[365.96,290.04],[371.17,280.18],[370.34,74.3],[371.46,65.25],[365.96,55.95],[370.3,271.0],[364.58,274.05],[360.65,281.19],[355.74,290.04],[360.57,93.74],[364.69,71.34],[357.27,84.78],[353.21,92.11],[354.75,99.56],[360.96,64.18],[355.74,55.95],[355.84,271.77],[360.57,252.26],[357.39,261.37],[351.6,255.18],[354.75,246.44],[348.93,240.62],[342.04,243.11],[350.62,281.33],[345.53,290.04],[348.93,105.38],[356.26,73.4],[349.22,79.81],[347.91,86.68],[345.67,96.14],[350.78,64.54],[345.53,55.95],[346.03,249.2],[344.33,273.02],[348.59,263.9],[342.98,256.53],[336.24,249.49],[338.66,265.12],[340.1,280.91],[335.32,290.04],[340.87,88.99],[345.89,72.63],[340.36,81.02],[336.0,94.66],[340.47,64.08],[335.32,55.95],[334.37,272.27],[320.0,228.08],[335.11,257.8],[325.84,242.85],[327.96,253.6],[328.9,263.61],[329.89,281.1],[325.11,290.04],[335.5,86.87],[329.58,98.64],[335.91,72.59],[331.35,80.91],[327.55,89.5],[330.21,64.76],[325.11,55.95],[320.0,117.92],[323.61,102.89],[321.45,110.28],[320.97,95.83],[324.42,272.7],[318.46,235.5],[316.52,242.91],[319.19,250.19],[321.79,257.67],[318.79,264.55],[311.33,246.65],[320.0,281.24],[314.89,290.04],[326.0,72.98],[321.37,81.39],[318.44,88.32],[320.0,64.76],[314.89,55.95],[314.21,102.77],[312.41,92.17],[297.09,103.47],[314.52,272.75],[312.67,256.45],[308.63,265.24],[304.08,251.03],[309.79,281.24],[304.68,290.04],[315.86,73.01],[311.08,82.24],[310.09,64.54],[304.68,55.96],[302.75,96.28],[304.36,87.56],[292.96,97.48],[291.07,105.38],[291.07,240.62],[304.96,272.65],[304.47,259.09],[299.56,264.75],[298.99,256.91],[294.24,249.95],[299.48,281.63],[294.47,290.04],[305.64,72.49],[301.05,79.82],[299.31,63.6],[294.47,55.96],[294.87,88.22],[287.16,93.69],[285.25,99.56],[292.1,259.23],[285.25,246.44],[286.93,253.89],[294.47,273.41],[291.04,266.13],[289.57,281.25],[284.26,290.04],[294.39,71.52],[291.6,79.61],[289.06,64.05],[284.26,55.96],[283.81,85.4],[279.43,93.74],[284.27,272.4],[282.91,261.22],[279.43,252.26],[279.1,281.86],[275.25,274.49],[274.04,290.04],[283.61,73.58],[278.67,64.65],[274.04,55.96],[269.6,271.56],[268.51,280.54],[263.83,290.04],[272.51,73.65],[268.38,64.38],[263.83,55.96],[258.13,281.28],[253.62,290.04],[258.36,64.51],[253.62,55.96],[252.53,273.2],[248.21,281.12],[243.4,290.04],[252.7,72.84],[248.29,64.34],[243.4,55.96],[247.01,81.2],[242.75,272.89],[247.01,264.8],[238.4,282.27],[233.22,290.04],[242.82,72.93],[238.19,63.97],[233.22,55.96],[236.64,81.2],[233.2,273.32],[236.64,264.8],[229.24,283.1],[232.68,72.77],[229.08,63.24],[192.72,102.71],[192.72,243.29],[199.14,109.13],[199.14,236.87],[209.19,105.04],[205.89,115.88],[205.89,230.12],[210.43,239.94],[215.26,112.59],[212.83,122.82],[212.83,223.18],[216.8,231.06],[221.06,237.84],[223.7,108.59],[221.56,118.85],[219.77,129.76],[219.77,216.24],[223.94,224.08],[226.96,231.14],[230.96,240.75],[230.96,105.25],[230.17,115.08],[228.45,125.98],[226.71,136.7],[226.71,209.3],[230.95,217.12],[234.81,210.21],[234.08,224.47],[237.87,233.84],[237.87,112.16],[237.14,122.28],[235.47,132.79],[241.02,216.58],[244.96,226.75],[244.96,119.25],[244.1,129.26],[250.47,210.57],[252.1,219.61],[252.1,126.39],[251.21,136.33],[258.31,203.45],[259.18,212.53],[259.18,133.47],[258.5,142.78],[265.47,197.44],[266.07,205.64],[266.07,140.36],[265.42,148.43],[280.0,187.68],[279.63,157.93],[284.79,181.83],[284.51,179.46],[285.83,177.2],[285.47,167.63],[284.97,165.24],[283.35,177.11],[284.52,173.61],[284.26,169.95],[281.37,175.41],[282.16,171.17],[280.9,173.21],[280.5,171.08],[278.48,173.6],[278.83,171.88],[276.96,172.84],[209.17,186.77],[212.4,177.36],[215.41,168.52],[199.54,186.77],[202.83,177.41],[206.0,168.53],[209.17,159.23],[189.9,186.77],[193.35,177.53],[196.37,168.52],[199.54,159.23],[180.26,186.77],[183.45,177.21],[174.47,178.98],[170.63,186.77],[186.74,168.62],[189.9,159.23],[165.94,179.83],[161.41,186.77],[168.19,173.74],[175.79,168.88],[180.26,159.23],[152.89,186.77],[157.42,180.54],[151.14,181.17],[161.13,173.41],[166.23,166.34],[170.63,159.23],[146.18,178.55],[152.28,173.36],[157.36,166.31],[161.41,159.23],[142.56,171.91],[152.89,159.23]],
    [[513.62,180.38],[518.11,181.59],[513.31,185.41],[515.69,177.38],[520.76,176.06],[520.76,169.94],[515.64,173.09],[515.71,168.55],[518.11,164.41],[513.5,165.55],[513.31,160.59],[510.06,181.61],[507.34,186.77],[510.12,164.52],[507.34,159.23],[434.09,159.23],[430.92,168.51],[424.02,186.25],[427.57,177.07],[434.09,186.77],[424.02,159.75],[419.24,178.95],[419.63,170.41],[414.05,184.69],[414.05,161.31],[411.24,176.53],[410.49,168.85],[404.3,182.12],[404.3,163.88],[401.26,172.8],[394.29,179.49],[394.29,166.51],[390.95,173.07],[385.84,178.12],[385.84,167.88],[382.85,172.78],[380.27,177.63],[380.27,168.37],[378.12,174.48],[376.74,177.49],[376.74,168.51],[378.27,171.13],[375.91,170.55],[375.46,175.28],[374.51,177.47],[374.24,171.15],[374.51,168.53],[373.61,175.81],[373.01,177.83],[372.78,170.07],[373.01,168.17],[371.29,176.66],[371.82,178.81],[371.17,168.73],[371.82,167.18],[371.18,180.23],[369.58,178.85],[370.26,167.01],[371.18,165.77],[363.47,169.96],[357.68,173.0],[359.19,180.29],[363.96,176.12],[364.95,181.17],[371.19,181.79],[369.76,181.35],[370.62,183.12],[369.66,165.02],[371.19,164.21],[359.19,165.7],[371.87,183.22],[362.56,185.49],[368.24,184.02],[371.06,184.81],[371.87,162.78],[369.73,162.51],[362.56,160.51],[365.14,165.33],[373.07,184.26],[373.0,186.15],[366.65,188.86],[370.11,187.15],[373.07,161.74],[371.65,160.62],[373.42,160.34],[374.59,161.27],[366.65,157.14],[369.49,159.12],[366.59,161.37],[374.59,184.73],[375.15,187.36],[370.5,191.61],[376.78,161.03],[375.05,159.15],[370.5,154.39],[376.78,184.97],[378.29,188.62],[374.18,194.98],[375.27,190.94],[380.18,160.48],[378.22,157.51],[374.18,151.02],[374.99,155.29],[380.18,185.52],[380.17,193.93],[378.71,200.16],[382.05,156.74],[385.41,159.23],[378.71,145.83],[379.91,152.12],[382.17,189.5],[385.41,186.77],[393.12,156.42],[386.79,153.16],[386.75,192.83],[393.12,189.58],[393.47,197.87],[393.48,148.26],[401.97,151.59],[401.97,194.41],[400.65,203.5],[400.94,142.26],[409.98,145.3],[408.27,134.42],[409.98,200.7],[416.83,137.78],[407.64,210.68],[416.82,208.22],[420.14,91.87],[427.36,93.58],[426.26,86.69],[431.33,90.22],[432.19,254.96],[426.25,259.31],[427.93,250.79],[420.14,254.13],[432.52,84.71],[436.22,89.47],[432.52,261.3],[436.74,256.38],[438.69,84.94],[438.68,261.06],[442.69,255.04],[443.96,91.41],[445.4,84.65],[445.39,261.36],[451.74,260.9],[449.81,86.34],[451.15,81.19],[451.14,264.82],[457.59,261.73],[457.59,84.27],[454.56,75.39],[461.47,76.2],[457.83,71.87],[454.56,270.61],[461.47,269.81],[457.82,274.07],[461.76,277.92],[461.77,68.08],[454.87,68.64],[454.86,277.36],[458.71,286.0],[458.71,60.0],[452.03,62.48],[452.03,283.52],[452.25,292.55],[452.26,53.46],[446.71,58.23],[444.48,50.29],[446.71,287.77],[444.48,295.71],[440.05,56.78],[437.07,50.11],[437.07,295.89],[440.04,289.22],[434.21,54.14],[432.64,50.03],[433.42,58.4],[434.17,291.9],[432.64,295.97],[433.42,287.6],[429.1,290.98],[428.42,48.56],[428.86,55.03],[428.34,62.84],[428.42,297.44],[424.55,293.18],[422.65,299.66],[428.33,283.16],[423.0,286.54],[422.66,46.34],[424.38,51.62],[421.31,58.09],[422.32,68.35],[419.74,51.19],[415.15,62.89],[416.04,45.52],[415.71,292.43],[416.04,300.48],[422.32,277.65],[415.25,283.07],[413.28,70.77],[413.28,275.23],[382.65,70.86],[373.85,72.62],[378.37,62.89],[373.85,273.38],[382.64,275.14],[377.84,282.62],[364.6,276.6],[366.4,77.6],[364.39,68.9],[366.39,268.41],[335.66,240.15],[343.11,245.13],[334.93,249.64],[343.12,100.88],[335.67,105.85],[338.01,94.68],[326.89,107.6],[329.58,97.41],[326.88,238.41],[326.6,244.41],[313.12,107.6],[313.53,101.18],[304.34,105.85],[313.11,238.41],[304.33,240.15],[310.71,248.49],[304.59,96.57],[296.89,100.88],[296.88,245.13],[302.07,251.42],[266.15,72.62],[273.61,77.6],[276.41,70.23],[273.6,268.41],[275.86,276.65],[266.15,273.39],[262.75,62.78],[257.36,70.87],[257.36,275.15],[262.01,282.88],[224.6,284.97],[226.72,275.24],[223.96,300.49],[222.01,293.6],[217.34,299.67],[216.95,293.19],[223.96,45.53],[217.35,46.35],[226.73,70.78],[224.22,61.17],[221.32,52.58],[217.68,68.36],[217.68,277.65],[218.48,287.22],[211.58,297.45],[215.54,52.13],[211.58,48.57],[217.0,59.12],[211.67,62.85],[211.66,283.17],[213.8,290.46],[209.57,290.7],[207.35,295.98],[211.35,54.73],[207.36,50.04],[206.58,58.41],[205.88,54.08],[202.93,50.12],[206.58,287.61],[205.56,291.77],[202.93,295.9],[199.96,56.78],[195.52,50.3],[199.96,289.23],[195.52,295.72],[193.3,58.24],[187.75,53.46],[193.29,287.78],[187.74,292.55],[187.97,62.48],[181.3,60.01],[187.97,283.53],[181.29,286.01],[185.14,68.65],[178.24,68.09],[182.19,72.08],[185.13,277.37],[178.23,277.93],[182.18,273.94],[185.44,75.4],[178.53,76.2],[185.44,270.62],[178.53,269.81],[182.41,84.28],[188.86,81.19],[188.86,264.82],[182.41,261.74],[188.26,85.12],[194.61,84.65],[190.43,259.43],[194.61,261.36],[201.32,84.94],[197.7,90.84],[203.51,89.29],[201.32,261.07],[196.45,254.91],[203.9,256.52],[207.48,261.3],[208.72,255.8],[207.48,84.71],[208.01,90.42],[213.75,259.31],[212.69,252.38],[213.75,86.7],[212.38,94.92],[219.86,254.14],[219.86,91.88],[223.18,137.78],[223.18,208.23],[232.58,210.97],[230.03,200.71],[232.98,134.87],[230.03,145.31],[238.03,194.42],[239.46,203.71],[239.58,142.43],[238.03,151.6],[246.91,197.47],[246.88,189.59],[246.76,148.27],[246.88,156.43],[254.59,186.78],[253.39,193.12],[257.84,156.53],[254.59,159.24],[253.25,153.2],[259.82,185.53],[258.89,189.9],[261.29,200.17],[259.73,194.91],[262.14,187.33],[263.22,184.98],[261.29,145.84],[259.86,152.04],[259.82,160.49],[261.75,157.38],[264.68,186.8],[265.82,194.99],[265.41,184.74],[266.49,185.64],[265.82,151.03],[263.22,161.04],[264.84,158.72],[264.02,190.78],[269.5,191.62],[266.93,184.27],[268.31,185.39],[269.5,154.4],[264.75,155.03],[267.06,159.85],[265.41,161.28],[270.71,186.96],[273.35,188.87],[268.14,183.23],[270.25,183.47],[270.04,158.58],[273.35,157.15],[266.93,161.75],[268.97,161.14],[273.55,184.51],[277.44,185.5],[277.44,160.52],[268.81,181.8],[270.35,180.95],[271.88,161.97],[269.39,162.89],[268.14,162.79],[275.12,164.95],[280.81,180.3],[275.22,180.52],[280.81,165.72],[268.83,180.24],[269.7,179.01],[270.25,164.59],[268.81,164.22],[282.32,173.01],[276.23,175.53],[275.59,170.07],[268.18,178.82],[268.57,177.57],[268.83,165.78],[266.99,177.84],[267.23,176.57],[268.18,167.19],[268.78,169.22],[270.4,167.1],[265.49,177.48],[266.35,175.27],[266.57,169.83],[266.99,168.18],[264.35,175.07],[263.26,177.5],[264.62,170.59],[265.49,168.54],[261.75,174.62],[259.73,177.64],[263.26,168.52],[261.8,171.36],[254.16,178.13],[257.19,173.02],[259.73,168.38],[245.72,179.5],[249.01,173.02],[254.16,167.89],[235.7,182.13],[239.0,172.64],[245.72,166.52],[229.7,177.06],[225.95,184.7],[235.7,163.89],[215.99,186.26],[220.25,175.5],[225.95,161.32],[220.53,167.03],[228.72,169.43],[205.92,186.78],[209.44,177.1],[215.99,159.76],[212.7,168.93],[205.92,159.24],[126.69,185.41],[128.44,181.69],[132.66,186.78],[121.89,181.59],[126.18,176.91],[123.98,172.6],[119.24,176.07],[124.85,168.85],[119.24,169.95],[135.66,166.17],[128.81,165.03],[132.66,159.24],[121.89,164.43],[126.69,160.61],[510.51,176.12],[510.39,169.74],[505.99,172.82],[503.93,179.71],[500.03,186.77],[504.12,166.26],[500.03,159.23],[499.49,172.79],[495.44,179.77],[491.51,186.77],[495.82,166.04],[491.51,159.23],[491.67,172.65],[486.85,179.56],[482.28,186.77],[487.45,165.81],[484.98,172.21],[482.28,159.23],[477.37,177.01],[472.65,186.77],[478.72,166.97],[472.65,159.23],[466.29,177.4],[463.01,186.77],[469.57,168.69],[463.01,159.23],[459.7,168.53],[456.61,177.49],[453.37,186.77],[453.37,159.23],[450.15,168.52],[446.93,177.41],[443.73,186.77],[443.73,159.23],[437.53,177.5],[440.55,168.48],[375.96,172.88],[374.11,173.74],[372.4,172.39],[372.5,174.42],[370.43,173.96],[370.65,171.16],[368.37,175.69],[369.23,169.09],[367.34,171.96],[367.27,178.31],[368.39,166.51],[366.99,168.74],[367.92,180.75],[368.17,164.28],[372.95,188.26],[372.66,158.29],[385.99,199.69],[384.26,207.33],[385.84,146.66],[384.27,138.67],[392.34,206.08],[390.2,215.02],[392.35,139.83],[390.2,130.98],[398.69,212.93],[396.29,222.93],[399.21,131.83],[396.29,123.07],[404.77,220.94],[402.43,230.93],[414.9,129.96],[407.78,124.48],[402.43,115.07],[413.85,218.6],[410.77,228.83],[408.51,238.88],[422.81,129.98],[418.04,121.92],[413.39,115.13],[408.51,107.12],[422.81,216.02],[419.74,226.06],[416.76,236.4],[414.43,246.64],[428.78,122.18],[423.83,114.38],[419.94,107.34],[414.43,99.36],[428.78,223.83],[425.5,234.39],[422.57,244.85],[434.74,114.37],[429.86,106.92],[424.92,100.32],[434.74,231.63],[431.64,241.54],[440.69,106.56],[434.81,97.44],[440.69,239.44],[436.44,248.85],[446.48,98.96],[446.48,247.04],[451.98,91.72],[451.98,254.29],[407.56,62.98],[412.63,54.12],[406.74,45.56],[408.73,289.09],[406.74,300.44],[406.07,283.52],[403.41,70.81],[397.66,62.61],[402.35,53.95],[396.57,45.59],[401.05,290.6],[396.57,300.41],[403.4,275.19],[397.31,282.87],[393.03,70.84],[387.88,62.47],[392.24,53.73],[386.37,45.61],[391.72,290.82],[386.36,300.39],[393.03,275.16],[387.37,283.31],[381.99,54.39],[376.16,45.63],[381.71,291.44],[376.16,300.38],[365.95,300.37],[371.17,290.51],[370.35,63.98],[371.46,54.92],[365.95,45.63],[370.3,281.33],[364.58,284.37],[360.65,291.52],[355.74,300.37],[360.58,83.42],[364.7,61.02],[357.28,74.46],[353.21,81.79],[354.76,89.24],[360.96,53.86],[355.74,45.64],[355.84,282.1],[360.57,262.58],[357.39,271.7],[351.6,265.51],[354.75,256.77],[348.93,250.95],[342.04,253.44],[350.62,291.65],[345.53,300.37],[348.94,95.06],[356.27,63.09],[349.23,69.49],[347.91,76.36],[345.68,85.82],[350.78,54.22],[345.53,45.64],[346.03,259.52],[344.33,283.34],[348.59,274.22],[342.98,266.85],[336.24,259.81],[338.66,275.44],[340.1,291.23],[335.32,300.37],[340.87,78.67],[345.9,62.31],[340.37,70.71],[336.01,84.34],[340.48,53.77],[335.32,45.64],[334.37,282.59],[320.0,238.41],[335.11,268.12],[325.84,253.18],[327.95,263.92],[328.9,273.93],[329.88,291.42],[325.1,300.37],[335.5,76.55],[329.58,88.33],[335.91,62.27],[331.36,70.6],[327.56,79.19],[330.22,54.45],[325.11,45.64],[320.01,107.6],[323.62,92.57],[321.46,99.96],[320.98,85.52],[324.41,283.02],[318.46,245.83],[316.51,253.24],[319.18,260.51],[321.79,268.0],[318.79,274.87],[311.32,256.97],[320.0,291.56],[314.89,300.37],[326.0,62.67],[321.37,71.07],[318.45,78.01],[320.0,54.45],[314.9,45.64],[314.21,92.45],[312.42,81.85],[297.09,93.15],[314.52,283.08],[312.67,266.78],[308.62,275.56],[304.08,261.35],[309.78,291.56],[304.68,300.37],[315.87,62.69],[311.08,71.93],[310.09,54.23],[304.68,45.64],[302.75,85.97],[304.37,77.24],[292.96,87.16],[291.07,95.06],[291.06,250.95],[304.95,282.98],[304.46,269.41],[299.56,275.08],[298.98,267.23],[294.23,260.28],[299.48,291.95],[294.47,300.37],[305.65,62.17],[301.05,69.51],[299.31,53.28],[294.47,45.64],[294.87,77.9],[287.16,83.37],[285.25,89.24],[292.1,269.55],[285.24,256.77],[286.92,264.22],[294.46,283.73],[291.03,276.45],[289.57,291.58],[284.26,300.37],[294.39,61.2],[291.6,69.3],[289.06,53.73],[284.26,45.64],[283.8,75.08],[279.43,83.42],[284.26,282.73],[282.9,271.55],[279.42,262.59],[279.1,292.18],[275.25,284.82],[274.05,300.37],[283.61,63.27],[278.67,54.33],[274.05,45.64],[269.59,281.89],[268.51,290.87],[263.84,300.38],[272.51,63.33],[268.39,54.06],[263.85,45.63],[258.13,291.62],[253.63,300.4],[258.36,54.18],[253.64,45.61],[252.51,283.55],[248.21,291.48],[243.43,300.42],[252.7,62.5],[248.3,54.0],[243.43,45.59],[246.97,70.84],[242.73,283.26],[246.97,275.17],[238.4,292.66],[233.26,300.45],[242.8,62.56],[238.2,53.6],[233.26,45.56],[236.6,70.82],[233.18,283.73],[236.59,275.2],[229.25,293.52],[232.66,62.37],[229.1,52.84],[188.02,91.72],[188.02,254.29],[193.52,98.96],[193.52,247.05],[204.03,96.27],[199.31,106.57],[199.31,239.45],[205.12,248.58],[209.03,104.56],[205.26,114.38],[205.26,231.64],[210.25,238.92],[215.37,245.08],[217.93,101.71],[214.44,111.6],[211.22,122.18],[211.22,223.83],[216.39,231.05],[220.32,237.65],[225.57,246.65],[225.57,99.37],[223.48,109.0],[220.33,119.59],[217.19,129.99],[217.19,216.03],[222.42,223.23],[225.35,215.86],[226.49,230.1],[231.49,238.89],[231.5,107.13],[229.42,117.07],[226.39,127.26],[232.32,221.37],[237.57,230.94],[237.58,115.08],[235.4,124.89],[240.91,214.19],[243.71,222.94],[243.71,123.08],[241.53,132.82],[247.76,206.13],[249.8,215.03],[249.8,130.99],[247.93,140.14],[254.1,199.27],[255.74,207.34],[255.74,138.68],[254.07,146.62],[267.39,187.9],[267.05,157.69],[271.91,181.84],[271.61,179.49],[272.93,177.22],[272.57,167.63],[272.08,165.23],[270.46,177.15],[271.62,173.62],[271.36,169.94],[268.5,175.44],[269.28,171.17],[268.03,173.22],[267.63,171.07],[265.62,173.61],[265.97,171.88],[264.1,172.85],[196.28,186.78],[199.5,177.37],[202.51,168.53],[186.63,186.78],[189.93,177.42],[193.1,168.54],[196.28,159.24],[176.99,186.78],[180.45,177.53],[183.47,168.53],[186.63,159.24],[167.35,186.78],[170.54,177.22],[161.57,178.99],[157.72,186.78],[173.83,168.63],[176.99,159.24],[153.03,179.83],[148.49,186.78],[155.28,173.74],[162.88,168.89],[167.35,159.24],[139.98,186.78],[144.51,180.55],[138.22,181.18],[148.22,173.42],[153.32,166.35],[157.72,159.24],[133.26,178.56],[139.36,173.37],[144.45,166.32],[148.49,159.24],[129.64,171.92],[139.98,159.24]],
    [[526.54,180.38],[531.03,181.59],[526.23,185.41],[528.61,177.38],[533.68,176.06],[533.68,169.94],[528.56,173.09],[528.63,168.55],[531.03,164.41],[526.41,165.55],[526.23,160.59],[522.97,181.61],[520.26,186.77],[523.04,164.52],[520.26,159.23],[446.99,159.23],[443.82,168.51],[436.92,186.25],[440.47,177.07],[446.99,186.77],[436.92,159.75],[432.14,178.94],[432.53,170.41],[426.95,184.69],[426.95,161.31],[424.13,176.53],[423.39,168.86],[417.2,182.11],[417.2,163.89],[414.16,172.8],[407.17,179.48],[407.18,166.52],[403.83,173.07],[398.73,178.12],[398.73,167.88],[395.72,172.78],[393.15,177.63],[393.15,168.37],[391.0,174.48],[389.62,177.49],[389.62,168.51],[391.15,171.13],[388.78,170.55],[388.34,175.28],[387.39,177.48],[387.12,171.15],[387.39,168.52],[386.49,175.82],[385.9,177.85],[385.66,170.05],[385.9,168.15],[384.17,176.69],[384.72,178.85],[384.07,168.7],[384.72,167.15],[384.08,180.28],[382.48,178.88],[383.17,166.97],[384.08,165.72],[376.38,169.97],[370.57,173.0],[372.05,180.23],[376.87,176.1],[377.83,181.13],[384.1,181.87],[382.67,181.4],[383.52,183.2],[382.58,164.97],[384.1,164.13],[372.05,165.76],[384.76,183.35],[375.35,185.39],[381.1,184.0],[383.9,184.9],[384.77,162.65],[382.62,162.47],[375.35,160.61],[378.03,165.37],[385.95,184.49],[385.77,186.36],[379.29,188.77],[382.83,187.18],[385.95,161.51],[384.47,160.49],[386.22,160.09],[387.47,160.89],[379.29,157.23],[382.22,159.12],[379.42,161.43],[387.47,185.1],[387.82,187.78],[382.87,191.66],[389.67,160.43],[387.77,158.74],[382.87,154.34],[389.67,185.57],[390.84,189.36],[386.13,195.3],[387.63,191.37],[393.03,159.51],[390.78,156.78],[386.13,150.7],[387.38,154.88],[393.03,186.49],[392.17,194.87],[390.02,200.92],[394.52,155.58],[398.13,157.67],[390.02,145.08],[391.92,151.21],[394.61,190.67],[398.13,188.33],[405.5,153.98],[398.85,151.48],[398.81,194.51],[405.5,192.02],[404.91,200.3],[404.93,145.82],[413.76,148.12],[413.75,197.88],[411.38,206.75],[411.64,138.97],[420.97,140.91],[417.99,130.31],[420.97,205.09],[426.88,132.6],[417.47,214.73],[426.88,213.4],[424.54,86.62],[431.91,87.43],[429.96,80.73],[435.43,83.6],[436.39,261.7],[429.95,265.27],[432.68,257.02],[424.53,259.38],[435.93,77.98],[440.19,82.25],[435.92,268.02],[440.72,263.67],[442.07,77.44],[442.06,268.56],[446.79,263.08],[448.11,83.21],[448.68,76.32],[448.67,269.69],[455.02,270.04],[453.27,77.44],[453.94,72.15],[453.93,273.85],[460.71,271.6],[460.72,74.4],[456.59,65.96],[463.55,65.93],[459.41,62.08],[456.58,280.04],[463.54,280.08],[459.4,283.86],[462.89,288.12],[462.9,57.88],[456.1,59.19],[456.08,286.82],[459.06,295.78],[459.07,50.21],[452.63,53.29],[452.62,292.71],[452.16,301.72],[452.18,44.28],[446.95,49.41],[444.31,41.59],[446.93,296.59],[444.3,304.41],[440.14,48.25],[436.99,41.66],[436.97,304.34],[440.13,297.75],[434.22,45.74],[432.6,41.63],[433.47,50.0],[434.16,300.31],[432.58,304.36],[433.46,296.0],[429.1,299.36],[428.39,40.18],[428.87,46.65],[428.38,54.46],[428.37,305.81],[424.54,301.54],[422.61,308.02],[428.37,291.54],[423.01,294.91],[422.62,37.98],[424.36,43.25],[421.33,49.74],[422.37,59.99],[419.73,42.84],[415.18,54.54],[416.01,37.18],[415.7,300.77],[416.0,308.82],[422.36,286.01],[415.27,291.41],[413.33,62.44],[413.32,283.56],[382.67,62.59],[373.87,64.36],[378.38,54.63],[373.85,281.64],[382.65,283.41],[377.85,290.88],[364.6,284.86],[366.41,69.34],[364.4,60.65],[366.4,276.66],[335.66,248.41],[343.11,253.38],[334.93,257.9],[343.12,92.63],[335.68,97.6],[338.01,86.42],[326.9,99.35],[329.58,89.16],[326.88,246.66],[326.6,252.66],[313.12,99.35],[313.53,92.93],[304.34,97.6],[313.11,246.66],[304.32,248.41],[310.71,256.74],[304.59,88.32],[296.89,92.63],[296.88,253.38],[302.06,259.68],[266.15,64.36],[273.6,69.35],[276.41,61.97],[273.59,276.67],[275.85,284.91],[266.13,281.65],[262.75,54.52],[257.35,62.6],[257.33,283.42],[262.0,291.14],[224.57,293.32],[226.67,283.57],[223.99,308.83],[222.02,301.95],[217.38,308.03],[216.96,301.55],[224.0,37.19],[217.39,37.98],[226.68,62.44],[224.2,52.83],[221.33,44.24],[217.64,59.99],[217.63,286.02],[218.46,295.58],[211.62,305.83],[215.56,43.76],[211.63,40.19],[216.99,50.76],[211.64,54.46],[211.62,291.55],[213.8,298.83],[209.56,299.08],[207.4,304.38],[211.35,46.35],[207.42,41.64],[206.55,50.0],[205.88,45.68],[203.03,41.67],[206.53,296.01],[205.55,300.18],[203.02,304.35],[199.88,48.26],[195.7,41.6],[199.86,297.76],[195.69,304.42],[193.07,49.42],[187.84,44.28],[193.06,296.6],[187.82,301.73],[187.38,53.29],[180.95,50.22],[187.37,292.72],[180.93,295.79],[183.92,59.19],[177.11,57.89],[180.59,62.28],[183.9,286.82],[177.1,288.13],[180.58,283.74],[183.42,65.96],[176.46,65.93],[183.41,280.05],[176.45,280.08],[179.29,74.41],[186.08,72.16],[186.07,273.85],[179.28,271.61],[184.98,75.98],[191.33,76.32],[186.94,268.3],[191.32,269.69],[197.94,77.45],[193.61,82.85],[199.57,82.03],[197.93,268.57],[192.34,263.06],[199.93,263.73],[204.07,268.03],[204.62,262.42],[204.08,77.99],[203.89,83.71],[210.04,265.28],[208.13,258.53],[210.05,80.74],[207.67,88.72],[215.46,259.39],[215.47,86.63],[213.13,132.61],[213.12,213.41],[222.79,214.99],[219.03,205.1],[223.21,130.9],[219.03,140.92],[226.25,197.89],[228.75,206.95],[228.85,139.21],[226.25,148.13],[235.42,199.87],[234.5,192.03],[235.31,145.86],[234.5,153.99],[241.88,188.34],[241.37,194.78],[245.4,155.36],[241.88,157.68],[241.19,151.52],[246.97,186.5],[246.48,190.96],[249.98,200.93],[247.84,195.86],[249.48,188.03],[250.33,185.58],[249.99,145.09],[247.87,151.11],[246.97,159.52],[249.2,156.65],[251.97,187.23],[253.87,195.31],[252.53,185.11],[253.68,185.9],[253.87,150.71],[250.33,160.44],[252.16,158.3],[251.65,191.29],[257.13,191.67],[254.05,184.5],[255.49,185.51],[257.13,154.35],[252.39,154.6],[254.3,159.64],[252.53,160.91],[257.98,186.96],[260.71,188.78],[255.24,183.36],[257.36,183.52],[257.33,158.56],[260.71,157.24],[254.05,161.52],[256.13,161.05],[260.72,184.45],[264.65,185.4],[264.65,160.62],[255.9,181.88],[257.44,181.0],[259.02,161.99],[256.49,162.81],[255.24,162.66],[262.24,164.99],[267.95,180.24],[262.33,180.49],[267.95,165.78],[255.92,180.29],[256.8,179.05],[257.33,164.54],[255.9,164.14],[269.43,173.01],[263.32,175.52],[262.68,170.08],[255.28,178.86],[255.68,177.61],[255.92,165.73],[254.1,177.86],[254.35,176.58],[255.28,167.16],[255.89,169.19],[257.49,167.06],[252.61,177.49],[253.48,175.28],[253.69,169.82],[254.11,168.16],[251.47,175.08],[250.39,177.5],[251.75,170.59],[252.62,168.53],[248.88,174.62],[246.86,177.64],[250.39,168.52],[248.93,171.36],[241.28,178.13],[244.31,173.02],[246.86,168.38],[232.83,179.49],[236.12,173.02],[241.28,167.89],[222.81,182.12],[226.11,172.64],[232.83,166.53],[216.81,177.06],[213.05,184.7],[222.81,163.9],[203.09,186.26],[207.35,175.5],[213.05,161.32],[207.63,167.03],[215.83,169.43],[193.01,186.78],[196.54,177.1],[203.09,159.76],[199.8,168.93],[193.01,159.24],[113.77,185.41],[115.52,181.69],[119.74,186.78],[108.97,181.59],[113.27,176.91],[111.07,172.6],[106.32,176.07],[111.94,168.85],[106.32,169.95],[122.74,166.17],[115.89,165.04],[119.74,159.24],[108.97,164.43],[113.77,160.61],[523.43,176.12],[523.31,169.74],[518.91,172.82],[516.84,179.71],[512.94,186.77],[517.03,166.26],[512.94,159.23],[512.4,172.79],[508.35,179.77],[504.42,186.77],[508.73,166.05],[504.42,159.23],[504.59,172.65],[499.76,179.56],[495.2,186.77],[500.37,165.81],[497.89,172.21],[495.2,159.23],[490.29,177.01],[485.56,186.77],[491.63,166.97],[485.56,159.23],[479.2,177.4],[475.92,186.77],[482.48,168.69],[475.92,159.23],[472.61,168.53],[469.51,177.49],[466.27,186.77],[466.27,159.23],[463.06,168.52],[459.84,177.41],[456.63,186.77],[456.63,159.23],[450.43,177.5],[453.46,168.48],[388.83,172.88],[386.99,173.74],[385.28,172.39],[385.38,174.43],[383.33,173.97],[383.54,171.15],[381.28,175.7],[382.14,169.07],[380.25,171.95],[380.18,178.32],[381.31,166.49],[379.9,168.73],[380.83,180.76],[381.07,164.27],[385.57,188.48],[385.33,158.1],[397.29,201.25],[394.67,208.64],[397.18,145.11],[394.67,137.36],[402.83,208.34],[399.64,216.96],[402.84,137.57],[399.64,129.04],[408.32,215.89],[404.72,225.53],[408.68,128.82],[404.73,120.47],[413.38,224.57],[409.83,234.2],[424.02,125.07],[416.3,120.5],[409.84,111.8],[422.68,223.35],[418.37,233.12],[414.89,242.82],[431.88,124.12],[426.17,116.7],[420.72,110.53],[414.89,103.18],[431.88,221.88],[427.61,231.47],[423.38,241.37],[419.8,251.24],[436.86,115.64],[430.99,108.51],[426.26,102.0],[419.81,94.76],[436.85,230.37],[432.3,240.45],[428.1,250.47],[441.81,107.14],[436.05,100.36],[430.33,94.42],[441.81,238.86],[437.51,248.31],[446.76,98.65],[439.79,90.34],[446.75,247.35],[441.36,256.16],[451.56,90.38],[451.55,255.62],[456.11,82.5],[456.1,263.5],[407.59,54.66],[412.63,45.79],[406.72,37.24],[408.73,297.41],[406.71,308.76],[406.08,291.83],[403.45,62.5],[397.68,54.32],[402.35,45.65],[396.55,37.3],[401.04,298.9],[396.54,308.7],[403.44,283.5],[397.32,291.16],[393.07,62.55],[387.9,54.2],[392.24,45.45],[386.35,37.34],[391.71,299.1],[386.34,308.66],[393.05,283.45],[387.37,291.59],[381.99,46.13],[376.16,37.37],[381.71,299.7],[376.14,308.64],[365.94,308.62],[371.17,298.76],[370.36,55.72],[371.47,46.67],[365.95,37.38],[370.3,289.59],[364.58,292.63],[360.64,299.77],[355.73,308.62],[360.59,75.17],[364.71,52.77],[357.29,66.2],[353.22,73.53],[354.77,80.99],[360.96,45.61],[355.75,37.39],[355.84,290.35],[360.57,270.84],[357.39,279.95],[351.6,273.76],[354.75,265.02],[348.93,259.2],[342.03,261.69],[350.62,299.9],[345.52,308.62],[348.95,86.81],[356.28,54.83],[349.24,61.24],[347.92,68.11],[345.69,77.57],[350.78,45.97],[345.54,37.39],[346.02,267.78],[344.33,291.59],[348.59,282.47],[342.98,275.11],[336.23,268.06],[338.66,283.7],[340.1,299.48],[335.31,308.62],[340.88,70.42],[345.9,54.06],[340.37,62.45],[336.01,76.09],[340.48,45.52],[335.33,37.39],[334.37,290.85],[319.99,246.66],[335.11,276.37],[325.84,261.43],[327.95,272.18],[328.89,282.18],[329.88,299.67],[325.1,308.62],[335.51,68.3],[329.59,80.07],[335.92,54.02],[331.36,62.35],[327.56,70.93],[330.22,46.2],[325.11,37.39],[320.01,99.35],[323.62,84.32],[321.46,91.71],[320.98,77.26],[324.41,291.27],[318.45,254.08],[316.51,261.49],[319.18,268.76],[321.78,276.25],[318.79,283.12],[311.32,265.23],[319.99,299.81],[314.89,308.62],[326.01,54.42],[321.38,62.82],[318.45,69.75],[320.01,46.2],[314.9,37.39],[314.22,84.2],[312.42,73.6],[297.09,84.9],[314.51,291.33],[312.66,275.03],[308.62,283.81],[304.07,269.61],[309.78,299.81],[304.68,308.62],[315.87,54.44],[311.09,63.68],[310.09,45.98],[304.69,37.39],[302.76,77.71],[304.37,68.99],[292.96,78.91],[291.07,86.81],[291.06,259.2],[304.95,291.23],[304.46,277.66],[299.55,283.33],[298.98,275.49],[294.23,268.53],[299.47,300.2],[294.46,308.62],[305.65,53.92],[301.05,61.26],[299.32,45.03],[294.48,37.39],[294.87,69.65],[287.16,75.12],[285.25,80.99],[292.09,277.81],[285.23,265.02],[286.91,272.47],[294.46,291.98],[291.02,284.71],[289.57,299.83],[284.26,308.62],[294.39,52.95],[291.6,61.04],[289.07,45.48],[284.27,37.39],[283.8,66.83],[279.43,75.17],[284.25,290.98],[282.89,279.8],[279.41,270.84],[279.09,300.43],[275.24,293.07],[274.05,308.63],[283.61,55.02],[278.68,46.08],[274.06,37.38],[269.58,290.14],[268.51,299.13],[263.85,308.64],[272.51,55.07],[268.39,45.8],[263.86,37.37],[258.13,299.89],[253.65,308.67],[258.37,45.92],[253.66,37.34],[252.5,291.83],[248.21,299.77],[243.45,308.71],[252.69,54.23],[248.31,45.72],[243.46,37.3],[246.95,62.56],[242.71,291.56],[246.94,283.46],[238.41,300.96],[233.28,308.77],[242.79,54.27],[238.21,45.29],[233.3,37.25],[236.56,62.51],[233.16,292.05],[236.55,283.51],[229.26,301.84],[232.65,54.05],[229.11,44.51],[183.9,82.51],[183.9,263.51],[188.45,90.39],[188.45,255.63],[199.21,89.02],[193.25,98.66],[193.25,247.36],[200.15,255.69],[203.15,97.88],[198.2,107.15],[198.19,238.86],[204.04,245.48],[209.88,250.95],[212.33,96.15],[207.64,105.53],[203.15,115.64],[203.15,230.37],[209.15,236.9],[213.87,242.97],[220.2,251.25],[220.2,94.77],[216.93,104.07],[212.5,114.19],[208.13,124.13],[208.12,221.89],[214.18,228.39],[216.2,220.73],[219.06,234.72],[225.11,242.83],[225.12,103.19],[221.83,112.79],[217.58,122.55],[223.79,225.35],[230.16,234.21],[230.17,111.81],[226.81,121.28],[231.44,217.19],[235.28,225.54],[235.28,120.48],[231.93,129.89],[237.27,208.37],[240.36,216.97],[240.37,129.05],[237.41,137.91],[242.75,200.83],[245.33,208.65],[245.33,137.37],[242.74,145.06],[254.73,188.09],[254.44,157.48],[259.01,181.85],[258.7,179.51],[260.02,177.23],[259.66,167.62],[259.17,165.22],[257.56,177.18],[258.72,173.63],[258.46,169.92],[255.62,175.46],[256.39,171.16],[255.15,173.22],[254.75,171.06],[252.75,173.61],[253.09,171.88],[251.23,172.85],[183.37,186.78],[186.6,177.37],[189.61,168.53],[173.73,186.78],[177.03,177.42],[180.2,168.54],[183.37,159.24],[164.09,186.78],[167.54,177.53],[170.56,168.53],[173.73,159.24],[154.44,186.78],[157.63,177.22],[148.65,178.99],[144.81,186.78],[160.92,168.63],[164.09,159.24],[140.11,179.83],[135.58,186.78],[142.36,173.75],[149.97,168.89],[154.44,159.24],[127.06,186.78],[131.59,180.55],[125.31,181.18],[135.31,173.42],[140.4,166.35],[144.81,159.24],[120.34,178.56],[126.45,173.37],[131.53,166.32],[135.58,159.24],[116.72,171.92],[127.06,159.24]],
    [[539.46,180.38],[543.95,181.59],[539.15,185.41],[541.53,177.38],[546.6,176.06],[546.6,169.94],[541.48,173.09],[541.55,168.55],[543.95,164.41],[539.33,165.55],[539.15,160.59],[535.89,181.61],[533.18,186.77],[535.96,164.52],[533.18,159.23],[459.89,159.24],[456.72,168.51],[449.82,186.24],[453.38,177.07],[459.89,186.76],[449.82,159.76],[445.04,178.94],[445.43,170.41],[439.85,184.69],[439.85,161.31],[437.03,176.53],[436.29,168.86],[430.1,182.11],[430.1,163.89],[427.05,172.8],[420.07,179.48],[420.07,166.52],[416.73,173.07],[411.62,178.12],[411.62,167.88],[408.61,172.78],[406.03,177.63],[406.03,168.37],[403.88,174.48],[402.5,177.49],[402.5,168.51],[404.03,171.13],[401.66,170.55],[401.22,175.29],[400.27,177.48],[400.0,171.14],[400.27,168.51],[399.37,175.83],[398.79,177.87],[398.54,170.04],[398.79,168.13],[397.07,176.71],[397.62,178.89],[396.96,168.67],[397.62,167.11],[397.0,180.33],[395.4,178.92],[396.08,166.92],[397.0,165.66],[389.3,169.98],[383.47,173.0],[384.93,180.18],[389.79,176.09],[390.73,181.09],[397.01,181.95],[395.59,181.45],[396.42,183.27],[395.5,164.92],[397.02,164.05],[384.93,165.82],[397.67,183.48],[388.16,185.29],[393.97,184.0],[396.76,184.99],[397.67,162.52],[395.51,162.43],[388.16,160.7],[390.93,165.4],[398.84,184.72],[398.56,186.57],[391.97,188.68],[395.58,187.21],[398.84,161.28],[397.31,160.37],[399.03,159.84],[400.35,160.52],[391.97,157.32],[394.99,159.11],[392.26,161.48],[400.34,185.47],[400.5,188.17],[395.3,191.67],[402.53,159.84],[400.49,158.35],[395.3,154.32],[402.53,186.16],[403.37,190.05],[398.15,195.54],[400.02,191.76],[405.83,158.57],[403.33,156.09],[398.15,150.45],[399.8,154.52],[405.82,187.42],[404.17,195.7],[401.38,201.49],[406.93,154.51],[410.74,156.19],[401.39,144.5],[403.93,150.41],[407.0,191.76],[410.74,189.81],[417.71,151.7],[410.82,149.95],[410.78,196.03],[417.7,194.3],[416.23,202.48],[416.26,143.64],[425.28,144.94],[425.28,201.06],[421.94,209.61],[422.17,136.08],[431.66,136.95],[427.5,126.75],[431.66,209.05],[436.59,128.02],[427.1,218.23],[436.59,217.99],[428.95,82.6],[436.37,82.54],[433.65,76.12],[439.41,78.33],[440.44,267.09],[433.64,269.88],[437.31,262.01],[428.94,263.4],[439.25,72.69],[443.98,76.43],[439.24,273.31],[444.51,269.55],[445.28,71.44],[445.27,274.56],[450.61,269.68],[451.95,76.46],[451.71,69.54],[451.7,276.46],[457.95,277.56],[456.39,70.11],[456.42,64.78],[456.41,281.22],[463.41,279.78],[463.42,66.22],[458.34,58.3],[465.25,57.51],[460.72,54.13],[458.33,287.71],[465.25,288.5],[460.71,291.81],[463.76,296.38],[463.78,49.62],[457.13,51.58],[457.11,294.43],[459.29,303.61],[459.31,42.38],[453.12,45.96],[453.11,300.04],[452.05,309.0],[452.08,37.0],[447.14,42.42],[444.17,34.72],[447.13,303.58],[444.15,311.27],[440.22,41.52],[436.91,35.0],[436.89,311.0],[440.2,304.48],[434.22,39.11],[432.56,35.01],[433.5,43.37],[434.16,306.93],[432.54,310.98],[433.49,302.63],[429.1,305.96],[428.36,33.58],[428.87,40.04],[428.42,47.84],[428.34,312.42],[424.52,308.13],[422.57,314.61],[428.4,298.15],[423.03,301.5],[422.59,31.38],[424.35,36.66],[421.34,43.15],[422.41,53.39],[419.71,36.25],[415.2,47.97],[415.98,30.6],[415.69,307.34],[415.97,315.39],[422.39,292.61],[415.29,297.99],[413.37,55.86],[413.35,290.13],[382.69,56.08],[373.88,57.85],[378.39,48.12],[373.86,288.15],[382.67,289.92],[377.85,297.39],[364.61,291.35],[366.42,62.84],[364.41,54.15],[366.4,283.16],[335.66,254.9],[343.11,259.88],[334.93,264.39],[343.13,86.13],[335.68,91.1],[338.02,79.92],[326.9,92.85],[329.59,82.65],[326.88,253.16],[326.6,259.16],[313.13,92.85],[313.54,86.42],[304.34,91.1],[313.1,253.16],[304.32,254.91],[310.71,263.24],[304.59,81.82],[296.9,86.13],[296.87,259.88],[302.06,266.17],[266.14,57.86],[273.6,62.84],[276.41,55.47],[273.58,283.17],[275.84,291.4],[266.12,288.15],[262.75,48.02],[257.34,56.08],[257.32,289.93],[261.99,297.64],[224.56,299.89],[226.63,290.15],[224.02,315.4],[222.03,308.52],[217.41,314.62],[216.98,308.14],[224.04,30.61],[217.43,31.39],[226.65,55.87],[224.19,46.25],[221.35,37.66],[217.61,53.4],[217.59,292.62],[218.45,302.17],[211.65,312.43],[215.58,37.17],[211.66,33.59],[216.97,44.16],[211.61,47.85],[211.59,298.17],[213.79,305.43],[209.55,305.69],[207.44,311.0],[211.35,39.75],[207.46,35.02],[206.51,43.37],[205.89,39.05],[203.11,35.01],[206.5,302.64],[205.55,306.81],[203.1,311.01],[199.8,41.52],[195.85,34.73],[199.78,304.49],[195.84,311.29],[192.88,42.43],[187.95,37.0],[192.87,303.59],[187.92,309.01],[186.9,45.96],[180.72,42.39],[186.88,300.05],[180.7,303.62],[182.9,51.58],[176.24,49.63],[179.27,54.33],[182.88,294.43],[176.23,296.39],[179.25,291.69],[181.68,58.3],[174.76,57.51],[181.66,287.71],[174.75,288.49],[176.6,66.22],[183.6,64.78],[183.58,281.23],[176.58,279.79],[182.06,68.45],[188.31,69.54],[183.78,275.6],[188.3,276.47],[194.74,71.44],[189.8,76.3],[195.81,76.19],[194.72,274.57],[188.52,269.76],[196.13,269.54],[200.75,273.32],[200.64,267.68],[200.77,72.69],[199.9,78.36],[206.36,269.89],[203.67,263.41],[206.37,76.12],[203.06,83.77],[211.05,263.41],[211.06,82.61],[203.41,128.02],[203.41,217.99],[213.18,218.46],[208.34,209.06],[213.62,127.47],[208.35,136.96],[214.72,201.06],[218.21,209.79],[218.3,136.37],[214.72,144.95],[224.05,202.0],[222.3,194.31],[223.97,143.71],[222.3,151.71],[229.27,189.82],[229.41,196.28],[233.01,154.27],[229.27,156.2],[229.21,149.99],[234.18,187.43],[234.11,191.92],[238.62,201.51],[235.94,196.68],[236.83,188.69],[237.47,186.17],[238.62,144.51],[235.87,150.28],[234.18,158.58],[236.67,155.96],[239.25,187.64],[241.86,195.55],[239.66,185.48],[240.87,186.16],[241.86,150.46],[237.47,159.84],[239.47,157.91],[239.26,191.74],[244.7,191.68],[241.17,184.73],[242.66,185.63],[244.71,154.34],[240.0,154.21],[241.51,159.43],[239.66,160.53],[245.21,186.95],[248.03,188.69],[242.34,183.49],[244.47,183.56],[244.6,158.54],[248.03,157.32],[241.16,161.29],[243.27,160.96],[247.88,184.4],[251.85,185.3],[251.85,160.72],[242.99,181.96],[244.52,181.05],[246.15,162.0],[243.59,162.74],[242.34,162.52],[249.34,165.03],[255.07,180.19],[249.43,180.45],[255.08,165.83],[243.01,180.34],[243.89,179.09],[244.42,164.49],[242.99,164.06],[256.54,173.01],[250.4,175.51],[249.77,170.09],[242.38,178.9],[242.78,177.63],[243.01,165.67],[241.21,177.88],[241.47,176.6],[242.38,167.12],[243.0,169.17],[244.58,167.02],[239.73,177.49],[240.59,175.29],[240.81,169.8],[241.21,168.14],[238.59,175.08],[237.5,177.5],[238.87,170.59],[239.73,168.52],[236.0,174.62],[233.97,177.64],[237.5,168.52],[236.04,171.36],[228.39,178.13],[231.43,173.02],[233.97,168.38],[219.93,179.49],[223.23,173.02],[228.39,167.89],[209.91,182.12],[213.21,172.64],[219.93,166.53],[203.91,177.06],[200.15,184.7],[209.91,163.9],[190.18,186.25],[194.45,175.49],[200.15,161.32],[194.73,167.03],[202.93,169.43],[180.11,186.77],[183.64,177.09],[190.18,159.76],[186.9,168.93],[180.11,159.24],[100.85,185.41],[102.6,181.69],[106.82,186.78],[96.05,181.59],[100.35,176.91],[98.15,172.6],[93.4,176.07],[99.02,168.85],[93.4,169.95],[109.82,166.17],[102.97,165.04],[106.82,159.24],[96.05,164.43],[100.85,160.61],[536.35,176.12],[536.23,169.74],[531.82,172.82],[529.76,179.71],[525.86,186.77],[529.95,166.26],[525.86,159.23],[525.32,172.79],[521.27,179.77],[517.34,186.76],[521.65,166.05],[517.34,159.23],[517.5,172.65],[512.68,179.56],[508.11,186.76],[513.29,165.81],[510.81,172.21],[508.11,159.24],[503.2,177.01],[498.47,186.76],[504.55,166.97],[498.47,159.24],[492.11,177.4],[488.83,186.76],[495.39,168.69],[488.83,159.23],[485.52,168.53],[482.42,177.49],[479.18,186.76],[479.18,159.23],[475.97,168.52],[472.75,177.41],[469.54,186.76],[469.54,159.23],[463.33,177.5],[466.36,168.48],[401.71,172.88],[399.87,173.74],[398.17,172.39],[398.27,174.44],[396.23,173.98],[396.44,171.13],[394.19,175.72],[395.05,169.04],[393.17,171.95],[393.1,178.33],[394.23,166.46],[392.82,168.72],[393.75,180.77],[393.98,164.26],[398.22,188.68],[398.02,157.92],[408.56,202.59],[405.14,209.65],[408.49,143.78],[405.14,136.34],[413.28,210.24],[409.13,218.45],[413.28,135.67],[409.14,127.55],[417.88,218.35],[413.2,227.52],[418.1,126.32],[413.21,118.48],[421.91,227.55],[417.28,236.71],[432.9,120.85],[424.71,117.19],[417.29,109.29],[431.29,227.4],[425.89,236.62],[421.3,245.84],[440.6,119.01],[434.07,112.29],[427.95,106.78],[421.31,100.16],[440.59,226.99],[435.25,236.03],[429.91,245.38],[425.2,254.77],[444.57,109.99],[437.92,103.59],[432.46,97.67],[425.21,91.23],[444.56,236.01],[438.87,245.5],[433.54,254.97],[448.51,100.97],[441.99,94.9],[435.62,89.67],[448.5,245.03],[443.13,253.92],[452.42,91.95],[444.53,84.51],[452.42,254.05],[446.04,262.17],[456.22,83.17],[456.21,262.83],[459.81,74.81],[459.8,271.2],[407.6,48.11],[412.63,39.23],[406.7,30.69],[408.73,303.96],[406.68,315.31],[406.09,298.38],[403.49,55.95],[397.69,47.79],[402.35,39.1],[396.54,30.76],[401.04,305.44],[396.52,315.23],[403.47,290.04],[397.33,297.69],[393.09,56.03],[387.91,47.68],[392.24,38.92],[386.34,30.82],[391.71,305.62],[386.33,315.18],[393.07,289.97],[387.38,298.1],[381.99,39.62],[376.15,30.86],[381.71,306.21],[376.13,315.14],[365.93,315.12],[371.17,305.26],[370.37,49.22],[371.47,40.17],[365.95,30.88],[370.31,296.09],[364.58,299.12],[360.64,306.26],[355.73,315.12],[360.6,68.66],[364.71,46.27],[357.3,59.7],[353.23,67.03],[354.77,74.49],[360.96,39.11],[355.75,30.89],[355.84,296.84],[360.58,277.34],[357.4,286.45],[351.61,280.26],[354.75,271.52],[348.93,265.7],[342.03,268.19],[350.61,306.4],[345.52,315.11],[348.95,80.31],[356.28,48.33],[349.25,54.74],[347.93,61.61],[345.69,71.07],[350.79,39.47],[345.54,30.89],[346.03,274.28],[344.33,298.09],[348.59,288.97],[342.98,281.6],[336.23,274.56],[338.66,290.19],[340.1,305.98],[335.31,315.11],[340.89,63.92],[345.91,47.56],[340.38,55.96],[336.02,69.59],[340.48,39.02],[335.33,30.89],[334.37,297.34],[319.99,253.16],[335.11,282.87],[325.83,267.93],[327.95,278.67],[328.89,288.68],[329.88,306.17],[325.1,315.11],[335.51,61.8],[329.59,73.57],[335.92,47.52],[331.37,55.85],[327.57,64.44],[330.22,39.7],[325.12,30.89],[320.01,92.85],[323.63,77.82],[321.47,85.21],[320.98,70.76],[324.41,297.77],[318.45,260.58],[316.51,267.99],[319.18,275.26],[321.78,282.75],[318.79,289.62],[311.31,271.73],[319.99,306.31],[314.89,315.11],[326.01,47.92],[321.38,56.32],[318.45,63.26],[320.01,39.7],[314.9,30.89],[314.22,77.7],[312.42,67.1],[297.1,78.4],[314.51,297.82],[312.66,281.52],[308.61,290.31],[304.07,276.11],[309.78,306.31],[304.68,315.12],[315.87,47.94],[311.09,57.18],[310.1,39.48],[304.69,30.89],[302.76,71.21],[304.37,62.49],[292.96,72.41],[291.07,80.31],[291.05,265.7],[304.95,297.72],[304.45,284.16],[299.55,289.83],[298.97,281.98],[294.22,275.03],[299.47,306.7],[294.46,315.12],[305.65,47.42],[301.05,54.76],[299.32,38.53],[294.48,30.89],[294.87,63.15],[287.16,68.62],[285.25,74.49],[292.09,284.3],[285.23,271.52],[286.91,278.97],[294.45,298.48],[291.02,291.2],[289.57,306.32],[284.26,315.12],[294.4,46.45],[291.6,54.54],[289.07,38.98],[284.27,30.89],[283.8,60.33],[279.43,68.67],[284.25,297.48],[282.89,286.3],[279.41,277.34],[279.09,306.93],[275.24,299.57],[274.05,315.13],[283.61,48.52],[278.68,39.58],[274.07,30.88],[269.57,296.64],[268.51,305.63],[263.86,315.15],[272.51,48.57],[268.4,39.3],[263.87,30.86],[258.13,306.4],[253.66,315.19],[258.38,39.41],[253.68,30.83],[252.49,298.34],[248.21,306.29],[243.47,315.24],[252.69,47.71],[248.32,39.19],[243.48,30.77],[246.93,56.03],[242.7,298.09],[246.91,289.98],[238.41,307.5],[233.31,315.32],[242.78,47.74],[238.22,38.75],[233.32,30.69],[236.54,55.96],[233.14,298.6],[236.52,290.06],[229.27,308.4],[232.64,47.5],[229.13,37.95],[180.2,74.81],[180.19,271.2],[183.79,83.18],[183.78,262.83],[194.64,83.09],[187.59,91.96],[187.58,254.05],[195.41,261.52],[197.5,92.34],[191.51,100.98],[191.5,245.04],[198.07,250.92],[204.52,255.68],[206.82,91.7],[201.08,100.47],[195.44,110.0],[195.44,236.02],[202.16,241.8],[207.55,247.29],[214.8,254.78],[214.8,91.24],[210.47,100.09],[204.89,109.63],[199.41,119.01],[199.41,227.0],[206.17,232.77],[207.29,224.92],[211.75,238.49],[218.69,245.85],[218.7,100.16],[214.33,109.32],[208.98,118.53],[215.36,228.65],[222.71,236.72],[222.72,109.3],[218.29,118.32],[222.03,219.68],[226.8,227.53],[226.8,118.48],[222.4,127.45],[226.83,210.26],[230.87,218.46],[230.87,127.56],[226.94,136.03],[231.43,202.17],[234.86,209.66],[234.87,136.35],[231.44,143.72],[242.06,188.27],[241.79,157.27],[246.1,181.86],[245.78,179.54],[247.1,177.24],[246.74,167.6],[246.26,165.21],[244.65,177.2],[245.81,173.63],[245.55,169.91],[242.73,175.47],[243.49,171.14],[242.26,173.22],[241.86,171.05],[239.86,173.61],[240.21,171.88],[238.35,172.85],[170.47,186.77],[173.7,177.37],[176.71,168.53],[160.82,186.77],[164.12,177.41],[167.29,168.54],[170.47,159.24],[151.18,186.77],[154.63,177.53],[157.65,168.53],[160.82,159.24],[141.53,186.77],[144.72,177.22],[135.74,178.99],[131.89,186.77],[148.01,168.63],[151.18,159.24],[127.2,179.83],[122.66,186.77],[129.45,173.74],[137.06,168.89],[141.53,159.24],[114.14,186.78],[118.67,180.55],[112.39,181.18],[122.39,173.42],[127.49,166.35],[131.89,159.24],[107.43,178.56],[113.53,173.37],[118.62,166.32],[122.66,159.24],[103.8,171.92],[114.14,159.24]],
    [[552.38,180.38],[556.87,181.59],[552.07,185.41],[554.45,177.38],[559.52,176.06],[559.52,169.94],[554.4,173.09],[554.47,168.55],[556.87,164.41],[552.25,165.55],[552.07,160.59],[548.81,181.61],[546.1,186.77],[548.88,164.52],[546.1,159.23],[472.8,159.24],[469.63,168.51],[462.72,186.24],[466.28,177.07],[472.8,186.76],[462.72,159.76],[457.95,178.94],[458.33,170.41],[452.75,184.69],[452.76,161.31],[449.93,176.52],[449.19,168.86],[443.0,182.11],[443.0,163.89],[439.95,172.8],[432.97,179.48],[432.97,166.52],[429.62,173.07],[424.51,178.12],[424.51,167.88],[421.5,172.78],[418.92,177.63],[418.92,168.37],[416.77,174.48],[415.39,177.49],[415.39,168.51],[416.92,171.13],[414.55,170.55],[414.1,175.29],[413.16,177.49],[412.89,171.14],[413.16,168.51],[412.26,175.84],[411.69,177.89],[411.44,170.03],[411.69,168.11],[409.97,176.74],[410.53,178.92],[409.87,168.64],[410.53,167.08],[409.91,180.39],[408.32,178.96],[408.99,166.88],[409.91,165.61],[402.22,170.0],[396.37,173.0],[397.81,180.12],[402.71,176.08],[403.63,181.06],[409.93,182.03],[408.52,181.5],[409.33,183.35],[408.42,164.87],[409.93,163.96],[397.81,165.87],[410.57,183.62],[400.98,185.2],[406.85,183.99],[409.63,185.09],[410.57,162.38],[408.41,162.38],[400.98,160.79],[403.84,165.42],[411.72,184.95],[411.35,186.79],[404.68,188.59],[408.35,187.24],[411.72,161.05],[410.15,160.24],[411.85,159.59],[413.22,160.15],[404.69,157.41],[407.78,159.11],[405.11,161.52],[413.21,185.85],[413.18,188.55],[407.76,191.67],[415.37,159.25],[413.2,157.97],[407.77,154.33],[415.36,186.74],[415.88,190.7],[410.21,195.72],[412.43,192.11],[418.56,157.67],[415.85,155.44],[410.21,150.28],[412.23,154.18],[418.56,188.33],[416.16,196.43],[412.8,201.93],[419.3,153.5],[423.25,154.78],[412.8,144.07],[415.93,149.7],[419.34,192.77],[423.25,191.22],[429.75,149.56],[422.72,148.55],[422.69,197.43],[429.74,196.44],[427.44,204.42],[427.49,141.69],[436.59,142.02],[436.58,203.97],[432.36,212.13],[432.56,133.54],[442.08,133.38],[436.85,123.67],[442.07,212.62],[446.02,123.94],[436.56,221.27],[446.02,222.06],[433.41,79.64],[440.77,78.75],[437.34,72.67],[443.32,74.22],[444.41,271.31],[437.34,273.33],[441.87,265.91],[433.4,266.36],[442.53,68.64],[447.65,71.83],[442.52,277.36],[448.18,274.21],[448.38,66.72],[448.37,279.28],[454.22,275.02],[455.57,70.96],[454.55,64.11],[454.54,281.89],[460.62,283.69],[459.26,64.16],[458.69,58.84],[458.67,287.16],[465.79,286.49],[465.8,59.5],[459.89,52.17],[466.69,50.69],[461.83,47.78],[459.87,293.83],[466.68,295.32],[461.83,298.16],[464.45,302.98],[464.47,43.02],[458.01,45.56],[457.99,300.45],[459.45,309.77],[459.46,36.22],[453.54,40.23],[453.53,305.77],[451.94,314.65],[451.97,31.35],[447.3,37.02],[444.03,29.44],[447.29,308.98],[444.01,316.56],[440.29,36.34],[436.84,29.89],[436.83,316.1],[440.27,309.65],[434.22,34.03],[432.52,29.94],[433.54,38.28],[434.17,312.0],[432.5,316.05],[433.52,307.71],[429.11,311.02],[428.33,28.52],[428.88,34.98],[428.45,42.78],[428.31,317.47],[424.51,313.18],[422.55,319.66],[428.42,303.22],[423.05,306.55],[422.56,26.33],[424.33,31.6],[421.35,38.1],[422.45,48.34],[419.7,31.21],[415.22,42.93],[415.96,25.57],[415.69,312.37],[415.94,320.42],[422.43,297.66],[415.31,303.02],[413.41,50.83],[413.39,295.16],[382.7,51.1],[373.89,52.88],[378.4,43.14],[373.87,293.12],[382.68,294.9],[377.86,302.36],[364.61,296.32],[366.43,57.87],[364.42,49.17],[366.41,288.13],[335.66,259.87],[343.11,264.85],[334.93,269.36],[343.13,81.15],[335.68,86.13],[338.02,74.95],[326.9,87.88],[329.59,77.68],[326.88,258.13],[326.6,264.13],[313.13,87.88],[313.54,81.45],[304.34,86.13],[313.1,258.13],[304.32,259.87],[310.71,268.21],[304.6,76.85],[296.9,81.15],[296.87,264.85],[302.06,271.14],[266.13,52.88],[273.6,57.87],[276.4,50.5],[273.58,288.14],[275.84,296.37],[266.11,293.13],[262.74,43.04],[257.32,51.1],[257.3,294.91],[261.98,302.62],[224.55,304.92],[226.6,295.18],[224.05,320.44],[222.04,313.56],[217.44,319.67],[216.99,313.19],[224.07,25.58],[217.46,26.34],[226.62,50.84],[224.18,41.22],[221.36,32.62],[217.58,48.34],[217.56,297.67],[218.44,307.21],[211.68,317.49],[215.6,32.11],[211.7,28.52],[216.96,39.11],[211.58,42.78],[211.57,303.23],[213.79,310.49],[209.55,310.76],[207.48,316.07],[211.35,34.68],[207.5,29.95],[206.48,38.29],[205.89,33.97],[203.18,29.89],[206.47,307.72],[205.55,311.89],[203.16,316.12],[199.74,36.35],[195.99,29.44],[199.72,309.66],[195.98,316.57],[192.72,37.02],[188.06,31.35],[192.7,308.99],[188.04,314.65],[186.48,40.23],[180.57,36.23],[186.47,305.78],[180.55,309.78],[182.02,45.56],[175.55,43.03],[178.14,47.98],[181.99,300.45],[175.54,302.99],[178.12,298.04],[180.14,52.17],[173.33,50.69],[180.12,293.84],[173.32,295.32],[174.22,59.5],[181.33,58.84],[181.32,287.16],[174.21,286.5],[179.39,62.32],[185.47,64.11],[180.88,281.54],[185.46,281.89],[191.64,66.73],[186.19,71.0],[192.17,71.56],[191.63,279.28],[184.92,275.2],[192.46,274.12],[197.48,277.37],[196.73,271.78],[197.49,68.64],[196.0,74.18],[202.66,273.33],[199.27,267.2],[202.67,72.68],[198.53,79.91],[206.6,266.36],[206.61,79.65],[193.99,123.95],[193.98,222.06],[203.75,221.46],[197.93,212.63],[204.19,124.51],[197.93,133.38],[203.42,203.98],[207.81,212.29],[207.88,133.87],[203.42,142.03],[212.79,203.92],[210.26,196.44],[212.74,141.79],[210.26,149.57],[216.76,191.23],[217.54,197.66],[220.66,153.26],[216.76,154.78],[217.31,148.59],[221.44,188.34],[221.78,192.82],[227.21,201.94],[224.05,197.4],[224.2,189.32],[224.64,186.75],[227.21,144.08],[223.88,149.55],[221.44,157.67],[224.16,155.31],[226.53,188.04],[229.79,195.73],[226.79,185.85],[228.06,186.41],[229.8,150.28],[224.64,159.26],[226.79,157.52],[226.86,192.15],[232.24,191.68],[228.28,184.96],[229.82,185.76],[232.24,154.34],[227.6,153.86],[228.72,159.22],[226.79,160.16],[232.43,186.95],[235.32,188.6],[229.43,183.63],[231.57,183.6],[231.85,158.51],[235.32,157.41],[228.28,161.05],[230.41,160.86],[235.02,184.35],[239.02,185.21],[239.02,160.8],[230.07,182.04],[231.6,181.09],[233.28,162.0],[230.68,162.65],[229.43,162.38],[236.44,165.06],[242.19,180.13],[236.53,180.42],[242.19,165.88],[230.09,180.4],[230.97,179.13],[231.49,164.43],[230.08,163.97],[243.63,173.0],[237.48,175.49],[236.84,170.09],[229.47,178.93],[229.88,177.66],[230.09,165.62],[228.32,177.89],[228.58,176.61],[229.47,167.08],[230.1,169.14],[231.66,166.98],[226.84,177.5],[227.71,175.29],[227.92,169.79],[228.32,168.12],[225.71,175.07],[224.62,177.5],[225.98,170.58],[226.84,168.51],[223.11,174.62],[221.08,177.63],[224.62,168.51],[223.16,171.36],[215.5,178.12],[218.54,173.02],[221.08,168.38],[207.04,179.49],[210.34,173.01],[215.5,167.89],[197.01,182.12],[200.32,172.63],[207.04,166.52],[191.01,177.05],[187.25,184.69],[197.01,163.89],[177.28,186.25],[181.54,175.49],[187.25,161.32],[181.82,167.03],[190.03,169.43],[167.2,186.77],[170.73,177.09],[177.28,159.76],[173.99,168.92],[167.2,159.24],[87.93,185.41],[89.68,181.68],[93.9,186.77],[83.13,181.59],[87.43,176.9],[85.23,172.6],[80.48,176.07],[86.1,168.85],[80.48,169.94],[96.91,166.17],[90.05,165.03],[93.9,159.24],[83.13,164.43],[87.93,160.61],[549.27,176.12],[549.15,169.74],[544.74,172.82],[542.68,179.71],[538.78,186.77],[542.87,166.26],[538.78,159.23],[538.24,172.79],[534.19,179.77],[530.26,186.76],[534.57,166.05],[530.26,159.24],[530.42,172.65],[525.6,179.56],[521.03,186.76],[526.2,165.81],[523.73,172.21],[521.03,159.24],[516.11,177.01],[511.39,186.76],[517.46,166.97],[511.39,159.24],[505.02,177.4],[501.74,186.76],[508.31,168.69],[501.74,159.24],[498.43,168.53],[495.34,177.49],[492.09,186.76],[492.09,159.24],[488.88,168.52],[485.65,177.41],[482.45,186.76],[482.45,159.24],[476.24,177.5],[479.27,168.49],[414.6,172.88],[412.76,173.75],[411.06,172.38],[411.16,174.44],[409.13,173.98],[409.34,171.12],[407.11,175.73],[407.96,169.02],[406.09,171.95],[406.02,178.34],[407.15,166.44],[405.75,168.71],[406.67,180.79],[406.9,164.24],[410.89,188.87],[410.73,157.74],[419.81,203.74],[415.65,210.41],[419.78,142.64],[415.66,135.59],[423.69,211.84],[418.68,219.56],[423.68,134.07],[418.68,126.44],[427.39,220.39],[421.74,229.0],[427.46,124.27],[421.74,117.0],[430.39,229.97],[424.78,238.56],[441.58,117.22],[433.04,114.47],[424.79,107.43],[439.73,230.84],[433.35,239.41],[427.77,248.08],[449.02,114.54],[441.8,108.58],[435.11,103.77],[427.77,97.92],[449.02,231.46],[442.72,239.86],[436.37,248.57],[430.65,257.37],[451.97,105.13],[444.66,99.5],[438.58,94.22],[430.65,88.63],[451.97,240.87],[445.27,249.68],[438.91,258.5],[454.89,95.72],[447.74,90.41],[440.82,85.92],[454.88,250.28],[448.56,258.52],[457.78,86.31],[449.1,79.8],[457.77,259.69],[450.52,267.04],[460.57,77.16],[460.56,268.84],[463.19,68.43],[463.18,277.57],[407.62,43.09],[412.63,34.2],[406.68,25.67],[408.73,308.97],[406.66,320.32],[406.11,303.39],[403.52,50.94],[397.7,42.79],[402.35,34.1],[396.52,25.77],[401.04,310.44],[396.5,320.23],[403.5,295.05],[397.34,302.68],[393.11,51.03],[387.92,42.69],[392.24,33.93],[386.33,25.84],[391.71,310.61],[386.32,320.16],[393.09,294.96],[387.39,303.08],[381.99,34.64],[376.14,25.88],[381.71,311.18],[376.13,320.11],[365.93,320.09],[371.17,310.23],[370.37,44.25],[371.47,35.19],[365.95,25.91],[370.32,301.05],[364.59,304.09],[360.64,311.23],[355.73,320.08],[360.6,63.69],[364.72,41.29],[357.31,54.73],[353.23,62.06],[354.78,69.51],[360.97,34.14],[355.75,25.92],[355.85,301.81],[360.58,282.31],[357.4,291.42],[351.61,285.23],[354.75,276.48],[348.93,270.67],[342.04,273.16],[350.62,311.37],[345.52,320.08],[348.95,75.33],[356.29,43.36],[349.25,49.77],[347.93,56.64],[345.7,66.1],[350.79,34.5],[345.54,25.92],[346.03,279.24],[344.33,303.06],[348.59,293.94],[342.98,286.57],[336.24,279.53],[338.66,295.16],[340.1,310.94],[335.31,320.08],[340.89,58.95],[345.91,42.59],[340.38,50.98],[336.02,64.62],[340.49,34.05],[335.33,25.92],[334.37,302.31],[319.99,258.13],[335.11,287.84],[325.84,272.9],[327.95,283.64],[328.89,293.65],[329.88,311.13],[325.1,320.08],[335.52,56.83],[329.59,68.6],[335.92,42.55],[331.37,50.88],[327.57,59.46],[330.23,34.73],[325.12,25.92],[320.01,87.88],[323.63,72.85],[321.47,80.24],[320.99,65.79],[324.41,302.73],[318.45,265.55],[316.51,272.95],[319.18,280.23],[321.78,287.71],[318.79,294.59],[311.31,276.69],[319.99,311.27],[314.89,320.08],[326.01,42.95],[321.38,51.35],[318.45,58.28],[320.01,34.73],[314.91,25.92],[314.22,72.73],[312.42,62.13],[297.1,73.43],[314.51,302.79],[312.66,286.49],[308.61,295.28],[304.07,281.07],[309.78,311.27],[304.68,320.08],[315.87,42.97],[311.09,52.21],[310.1,34.51],[304.69,25.92],[302.76,66.24],[304.37,57.52],[292.96,67.44],[291.07,75.34],[291.05,270.67],[304.95,302.69],[304.45,289.13],[299.55,294.79],[298.97,286.95],[294.22,280.0],[299.47,311.66],[294.47,320.08],[305.65,42.45],[301.06,49.79],[299.32,33.56],[294.48,25.92],[294.87,58.18],[287.16,63.64],[285.25,69.52],[292.08,289.27],[285.23,276.49],[286.9,283.94],[294.45,303.44],[291.02,296.17],[289.57,311.29],[284.26,320.09],[294.4,41.48],[291.6,49.57],[289.07,34.01],[284.28,25.92],[283.8,55.36],[279.43,63.69],[284.25,302.44],[282.89,291.27],[279.4,282.31],[279.09,311.9],[275.23,304.54],[274.06,320.1],[283.61,43.55],[278.68,34.61],[274.08,25.91],[269.57,301.61],[268.51,310.6],[263.86,320.12],[272.5,43.6],[268.4,34.32],[263.88,25.89],[258.13,311.37],[253.67,320.17],[258.38,34.43],[253.69,25.84],[252.49,303.32],[248.22,311.28],[243.49,320.24],[252.68,42.73],[248.32,34.2],[243.5,25.77],[246.91,51.04],[242.69,303.09],[246.89,294.97],[238.42,312.51],[233.33,320.33],[242.78,42.74],[238.23,33.75],[233.35,25.68],[236.51,50.95],[233.13,303.61],[236.49,295.07],[229.28,313.43],[232.63,42.48],[229.13,32.93],[176.83,68.43],[176.82,277.57],[179.45,77.16],[179.44,268.85],[190.23,78.29],[182.24,86.32],[182.23,259.69],[190.84,266.24],[192.05,87.81],[185.12,95.72],[185.12,250.29],[192.3,255.4],[199.24,259.42],[201.38,88.2],[194.69,96.28],[188.04,105.13],[188.03,240.88],[195.35,245.89],[201.31,250.74],[209.35,257.38],[209.36,88.63],[204.06,96.95],[197.47,105.82],[190.99,114.54],[190.98,231.47],[198.34,236.46],[198.59,228.53],[204.51,241.54],[212.23,248.08],[212.24,97.93],[206.87,106.55],[200.55,115.12],[207.01,231.35],[215.22,238.57],[215.22,107.44],[209.83,115.92],[212.66,221.72],[218.26,229.01],[218.27,117.0],[212.91,125.44],[216.42,211.85],[221.32,219.56],[221.33,126.45],[216.5,134.45],[220.14,203.32],[224.34,210.41],[224.35,135.6],[220.16,142.56],[229.36,188.44],[229.13,157.08],[233.19,181.87],[232.86,179.56],[234.18,177.24],[233.82,167.59],[233.34,165.19],[231.74,177.23],[232.89,173.63],[232.63,169.89],[229.83,175.48],[230.59,171.13],[229.37,173.22],[228.97,171.04],[226.98,173.61],[227.32,171.87],[225.46,172.84],[157.56,186.77],[160.79,177.37],[163.8,168.53],[147.91,186.77],[151.21,177.41],[154.38,168.53],[157.56,159.24],[138.27,186.77],[141.72,177.53],[144.74,168.53],[147.91,159.24],[128.62,186.77],[131.81,177.21],[122.83,178.98],[118.98,186.77],[135.1,168.63],[138.27,159.24],[114.28,179.83],[109.75,186.77],[116.53,173.74],[124.14,168.89],[128.62,159.24],[101.22,186.77],[105.76,180.55],[99.47,181.17],[109.48,173.42],[114.57,166.35],[118.98,159.24],[94.51,178.56],[100.61,173.36],[105.7,166.31],[109.75,159.24],[90.88,171.92],[101.22,159.24]],
    [[565.3,180.37],[569.79,181.59],[564.99,185.41],[567.37,177.38],[572.44,176.06],[572.44,169.94],[567.32,173.09],[567.39,168.55],[569.79,164.41],[565.17,165.55],[564.99,160.59],[561.73,181.61],[559.02,186.77],[561.8,164.52],[559.02,159.23],[485.71,159.24],[482.54,168.51],[475.63,186.24],[479.19,177.07],[485.71,186.76],[475.63,159.76],[470.85,178.94],[471.24,170.41],[465.66,184.68],[465.66,161.31],[462.84,176.52],[462.09,168.86],[455.9,182.11],[455.9,163.89],[452.85,172.8],[445.87,179.48],[445.87,166.52],[442.52,173.07],[437.4,178.11],[437.4,167.88],[434.39,172.78],[431.81,177.63],[431.81,168.37],[429.66,174.48],[428.28,177.49],[428.28,168.51],[429.81,171.13],[427.44,170.55],[426.99,175.29],[426.06,177.5],[425.78,171.13],[426.06,168.5],[425.15,175.85],[424.58,177.9],[424.33,170.01],[424.58,168.1],[422.87,176.76],[423.44,178.96],[422.77,168.61],[423.44,167.04],[422.83,180.44],[421.24,178.99],[421.91,166.84],[422.83,165.55],[415.14,170.01],[409.28,173.0],[410.7,180.07],[415.63,176.07],[416.54,181.02],[422.84,182.12],[421.44,181.55],[422.24,183.44],[421.34,164.82],[422.85,163.88],[410.7,165.92],[423.47,183.76],[413.81,185.11],[419.73,183.99],[422.5,185.19],[423.47,162.24],[421.32,162.33],[413.81,160.88],[416.75,165.45],[424.6,185.19],[424.15,187.0],[417.41,188.5],[421.13,187.27],[424.6,160.81],[423.0,160.11],[424.66,159.34],[426.07,159.77],[417.42,157.5],[420.57,159.1],[417.98,161.57],[426.07,186.22],[425.86,188.92],[420.27,191.65],[428.17,158.68],[425.92,157.6],[420.27,154.35],[428.17,187.32],[428.38,191.32],[422.31,195.85],[424.84,192.43],[431.25,156.78],[428.36,154.83],[422.31,150.15],[424.67,153.88],[431.24,189.22],[428.14,197.08],[424.25,202.24],[431.61,152.55],[435.66,153.42],[424.25,143.76],[427.93,149.06],[431.63,193.73],[435.66,192.57],[441.64,147.56],[434.55,147.26],[434.52,198.71],[441.63,198.44],[438.54,206.16],[438.6,139.95],[447.68,139.33],[447.68,206.66],[442.65,214.35],[442.81,131.3],[452.26,130.15],[446.05,121.04],[452.25,215.85],[455.2,120.34],[445.87,223.88],[455.19,225.66],[437.92,77.62],[445.14,75.95],[441.08,70.27],[447.19,71.17],[448.33,274.48],[441.07,275.72],[446.38,268.84],[437.92,268.37],[445.79,65.7],[451.23,68.33],[445.79,280.29],[451.76,277.78],[451.4,63.17],[451.39,282.83],[457.68,279.23],[459.01,66.6],[457.24,59.9],[457.24,286.1],[463.08,288.55],[461.93,59.43],[460.78,54.2],[460.77,291.8],[467.91,291.89],[467.92,54.11],[461.28,47.41],[467.9,45.29],[462.79,42.85],[461.27,298.59],[467.9,300.72],[462.8,303.08],[465.01,308.1],[465.02,37.89],[458.8,40.96],[458.78,305.04],[459.54,314.44],[459.55,31.55],[453.9,35.93],[453.89,310.07],[451.83,318.84],[451.85,27.15],[447.45,33.02],[443.91,25.56],[447.44,312.97],[443.89,320.42],[440.35,32.56],[436.79,26.17],[436.77,319.81],[440.34,313.42],[434.23,30.34],[432.49,26.26],[433.57,34.59],[434.17,315.69],[432.47,319.73],[433.56,311.4],[429.11,314.69],[428.3,24.84],[428.88,31.3],[428.47,39.09],[428.28,321.15],[424.51,316.85],[422.52,323.32],[428.45,306.9],[423.06,310.21],[422.54,22.67],[424.32,27.94],[421.36,34.44],[422.47,44.66],[419.69,27.55],[415.23,39.28],[415.94,21.91],[415.69,316.02],[415.92,324.07],[422.46,301.32],[415.33,306.67],[413.44,47.18],[413.42,298.81],[382.72,47.49],[373.9,49.28],[378.4,39.54],[373.88,296.72],[382.7,298.5],[377.87,305.96],[364.62,299.92],[366.44,54.27],[364.42,45.58],[366.42,291.72],[335.66,263.47],[343.11,268.44],[334.93,272.96],[343.13,77.56],[335.68,82.53],[338.02,71.35],[326.9,84.28],[329.59,74.09],[326.88,261.72],[326.6,267.73],[313.13,84.28],[313.54,77.86],[304.34,82.53],[313.11,261.72],[304.32,263.47],[310.71,271.8],[304.6,73.25],[296.9,77.56],[296.88,268.44],[302.06,274.74],[266.13,49.28],[273.59,54.27],[276.4,46.9],[273.57,291.73],[275.83,299.97],[266.11,296.72],[262.74,39.44],[257.31,47.49],[257.29,298.51],[261.98,306.22],[224.54,308.57],[226.57,298.83],[224.07,324.09],[222.05,317.21],[217.47,323.34],[217.0,316.85],[224.09,21.92],[217.49,22.67],[226.59,47.18],[224.17,37.56],[221.37,28.96],[217.55,44.67],[217.53,301.34],[218.43,310.88],[211.71,321.17],[215.61,28.45],[211.72,24.85],[216.95,35.44],[211.56,39.1],[211.54,306.91],[213.79,314.16],[209.54,314.43],[207.51,319.75],[211.35,31.01],[207.53,26.26],[206.46,34.59],[205.89,30.28],[203.24,26.18],[206.44,311.42],[205.55,315.58],[203.23,319.84],[199.68,32.57],[196.12,25.57],[199.66,313.44],[196.1,320.44],[192.57,33.02],[188.18,27.15],[192.56,312.98],[188.16,318.85],[186.12,35.93],[180.47,31.56],[186.11,310.08],[180.46,314.46],[181.24,40.96],[175.0,37.9],[177.16,43.04],[181.21,305.05],[174.99,308.11],[177.15,302.97],[178.74,47.41],[172.12,45.28],[178.73,298.59],[172.11,300.71],[172.1,54.11],[179.24,54.2],[179.23,291.8],[172.09,291.89],[176.93,57.46],[182.77,59.9],[178.18,286.25],[182.77,286.1],[188.62,63.17],[182.74,66.83],[188.62,68.03],[188.61,282.84],[181.5,279.51],[188.88,277.61],[194.22,280.3],[192.86,274.82],[194.22,65.71],[192.14,71.04],[198.93,275.73],[194.89,270.0],[198.94,70.28],[194.04,77.02],[202.09,268.38],[202.09,77.63],[184.81,120.34],[184.81,225.66],[194.45,224.04],[187.75,215.86],[194.89,121.97],[187.75,130.15],[192.33,206.67],[197.54,214.49],[197.59,131.67],[192.32,139.34],[201.63,205.64],[198.37,198.45],[201.62,140.06],[198.37,147.56],[204.34,192.58],[205.73,198.91],[208.37,152.3],[204.34,153.43],[205.48,147.31],[208.76,189.23],[209.49,193.66],[215.76,202.25],[212.16,198.03],[211.59,189.93],[211.83,187.33],[215.76,143.76],[211.9,148.9],[208.76,156.78],[211.66,154.69],[213.82,188.43],[217.7,195.85],[213.94,186.23],[215.24,186.67],[217.7,150.16],[211.83,158.68],[214.11,157.15],[214.46,192.53],[219.74,191.66],[215.41,185.2],[216.97,185.89],[219.74,154.35],[215.19,153.54],[215.92,159.01],[213.93,159.78],[219.64,186.94],[222.59,188.5],[216.54,183.76],[218.67,183.65],[219.07,158.49],[222.59,157.5],[215.4,160.81],[217.54,160.76],[222.16,184.3],[226.19,185.12],[226.19,160.89],[217.16,182.12],[218.67,181.14],[220.39,162.0],[217.77,162.57],[216.53,162.24],[223.53,165.09],[229.3,180.07],[223.62,180.39],[229.31,165.93],[217.18,180.45],[218.06,179.17],[218.57,164.38],[217.16,163.89],[230.73,173.0],[224.56,175.48],[223.92,170.1],[216.57,178.96],[216.98,177.69],[217.18,165.56],[215.42,177.9],[215.69,176.62],[216.57,167.05],[217.2,169.11],[218.74,166.94],[213.95,177.5],[214.82,175.29],[215.03,169.78],[215.42,168.1],[212.82,175.07],[211.73,177.49],[213.1,170.58],[213.95,168.51],[210.23,174.61],[208.19,177.63],[211.73,168.51],[210.27,171.35],[202.6,178.12],[205.65,173.01],[208.19,168.38],[194.14,179.48],[197.44,173.01],[202.6,167.89],[184.11,182.11],[187.42,172.63],[194.14,166.52],[178.1,177.05],[174.35,184.69],[184.11,163.89],[164.37,186.24],[168.64,175.49],[174.35,161.32],[168.92,167.03],[177.13,169.43],[154.3,186.77],[157.83,177.09],[164.37,159.76],[161.09,168.92],[154.3,159.24],[75.01,185.4],[76.76,181.68],[80.98,186.77],[70.21,181.58],[74.51,176.9],[72.31,172.6],[67.56,176.07],[73.18,168.85],[67.56,169.94],[83.99,166.17],[77.14,165.03],[80.98,159.24],[70.21,164.42],[75.01,160.6],[562.19,176.12],[562.07,169.74],[557.66,172.82],[555.6,179.71],[551.7,186.76],[555.79,166.26],[551.7,159.24],[551.16,172.79],[547.11,179.76],[543.17,186.76],[547.48,166.05],[543.17,159.24],[543.34,172.65],[538.51,179.56],[533.94,186.76],[539.12,165.81],[536.64,172.21],[533.94,159.24],[529.03,177.01],[524.3,186.76],[530.38,166.97],[524.3,159.24],[517.93,177.4],[514.65,186.76],[521.22,168.69],[514.65,159.24],[511.34,168.53],[508.25,177.49],[505.0,186.76],[505.0,159.24],[501.79,168.52],[498.56,177.41],[495.36,186.76],[495.36,159.24],[489.15,177.5],[492.18,168.49],[427.48,172.88],[425.64,173.75],[423.96,172.38],[424.05,174.45],[422.03,173.99],[422.25,171.11],[420.03,175.74],[420.88,169.0],[419.01,171.94],[418.95,178.35],[420.07,166.41],[418.67,168.71],[419.59,180.81],[419.82,164.22],[423.56,189.06],[423.44,157.57],[431.04,204.72],[426.21,210.93],[431.05,141.66],[426.22,135.07],[434.06,213.17],[428.27,220.32],[434.04,132.74],[428.27,125.67],[436.84,222.06],[430.32,230.02],[436.77,122.6],[430.32,115.98],[438.83,231.89],[432.34,239.84],[450.07,114.11],[441.29,112.28],[432.34,106.16],[448.02,233.74],[440.76,241.59],[434.29,249.6],[457.19,110.65],[449.38,105.49],[442.21,101.43],[434.29,96.39],[457.18,235.34],[450.03,243.03],[442.79,251.01],[436.15,259.15],[459.12,100.97],[451.25,96.16],[444.64,91.56],[436.15,86.85],[459.12,245.03],[451.51,253.07],[444.24,261.15],[461.01,91.3],[453.33,86.79],[445.97,83.06],[461.0,254.7],[453.83,262.22],[462.87,81.63],[453.54,76.09],[462.86,264.37],[454.86,270.9],[464.65,72.22],[464.64,273.78],[466.3,63.26],[466.29,282.74],[407.63,39.45],[412.62,30.55],[406.66,22.04],[408.74,312.61],[406.64,323.95],[406.12,307.02],[403.54,47.31],[397.71,39.17],[402.34,30.47],[396.51,22.14],[401.04,314.06],[396.49,323.85],[403.52,298.68],[397.35,306.3],[393.13,47.41],[387.92,39.08],[392.24,30.32],[386.32,22.23],[391.71,314.22],[386.31,323.77],[393.12,298.58],[387.4,306.69],[381.99,31.03],[376.14,22.28],[381.71,314.78],[376.12,323.71],[365.93,323.69],[371.17,313.83],[370.38,40.65],[371.47,31.59],[365.95,22.31],[370.32,304.65],[364.59,307.68],[360.64,314.82],[355.73,323.68],[360.61,60.09],[364.72,37.7],[357.31,51.13],[353.24,58.46],[354.78,65.92],[360.97,30.54],[355.75,22.32],[355.85,305.4],[360.59,285.9],[357.41,295.01],[351.61,288.82],[354.76,280.08],[348.93,274.26],[342.04,276.75],[350.62,314.96],[345.53,323.67],[348.95,71.74],[356.29,39.77],[349.25,46.17],[347.94,53.04],[345.7,62.5],[350.79,30.91],[345.54,22.32],[346.03,282.84],[344.33,306.65],[348.6,297.53],[342.99,290.16],[336.24,283.12],[338.66,298.75],[340.1,314.53],[335.32,323.67],[340.89,55.35],[345.91,39.0],[340.38,47.39],[336.02,61.02],[340.49,30.45],[335.33,22.33],[334.37,305.9],[319.99,261.72],[335.12,291.43],[325.84,276.49],[327.95,287.24],[328.9,297.24],[329.88,314.72],[325.1,323.67],[335.52,53.23],[329.59,65.01],[335.92,38.96],[331.37,47.28],[327.57,55.87],[330.23,31.13],[325.12,22.33],[320.01,84.28],[323.63,69.25],[321.47,76.64],[320.99,62.2],[324.41,306.33],[318.46,269.14],[316.51,276.55],[319.18,283.82],[321.79,291.31],[318.79,298.18],[311.32,280.29],[320.0,314.86],[314.89,323.67],[326.01,39.35],[321.38,47.76],[318.46,54.69],[320.01,31.13],[314.91,22.33],[314.22,69.13],[312.42,58.53],[297.1,69.83],[314.52,306.38],[312.66,290.09],[308.62,298.87],[304.07,284.67],[309.78,314.87],[304.68,323.67],[315.87,39.38],[311.09,48.61],[310.1,30.91],[304.7,22.33],[302.76,62.65],[304.37,53.92],[292.96,63.84],[291.07,71.74],[291.05,274.26],[304.95,306.28],[304.45,292.72],[299.55,298.39],[298.97,290.55],[294.22,283.6],[299.48,315.26],[294.47,323.68],[305.65,38.86],[301.05,46.19],[299.32,29.97],[294.49,22.33],[294.87,54.58],[287.15,60.05],[285.25,65.92],[292.08,292.87],[285.23,280.09],[286.9,287.53],[294.46,307.04],[291.02,299.76],[289.57,314.88],[284.26,323.68],[294.4,37.89],[291.6,45.98],[289.08,30.42],[284.28,22.32],[283.8,51.76],[279.42,60.1],[284.25,306.04],[282.88,294.86],[279.4,285.91],[279.1,315.49],[275.23,308.14],[274.07,323.69],[283.61,39.95],[278.68,31.02],[274.08,22.31],[269.57,305.21],[268.51,314.19],[263.87,323.72],[272.5,40.0],[268.4,30.73],[263.89,22.28],[258.13,314.98],[253.69,323.78],[258.38,30.82],[253.7,22.23],[252.48,306.93],[248.22,314.89],[243.5,323.86],[252.67,39.12],[248.33,30.59],[243.52,22.15],[246.89,47.42],[242.69,306.7],[246.88,298.59],[238.43,316.13],[233.35,323.97],[242.77,39.12],[238.23,30.12],[233.37,22.04],[236.49,47.31],[233.12,307.25],[236.47,298.7],[229.29,317.07],[232.62,38.84],[229.14,29.28],[173.72,63.26],[173.71,282.74],[175.37,72.22],[175.36,273.78],[185.96,74.51],[177.15,81.63],[177.14,264.37],[186.41,269.96],[186.74,84.17],[179.0,91.3],[179.0,254.71],[186.69,259.02],[194.02,262.27],[195.97,85.57],[188.45,92.89],[180.89,100.97],[180.89,245.03],[188.7,249.23],[195.15,253.42],[203.86,259.15],[203.86,86.85],[197.7,94.55],[190.19,102.67],[182.82,110.66],[182.82,235.35],[190.66,239.53],[190.07,231.61],[197.34,243.93],[205.72,249.61],[205.72,96.4],[199.46,104.39],[192.27,112.24],[198.74,233.54],[207.67,239.84],[207.67,106.16],[201.41,114.02],[203.35,223.36],[209.68,230.02],[209.69,115.98],[203.47,123.8],[206.05,213.17],[211.74,220.33],[211.74,125.68],[206.1,133.13],[208.87,204.3],[213.79,210.94],[213.79,135.07],[208.9,141.57],[216.66,188.61],[216.46,156.89],[220.27,181.88],[219.93,179.58],[221.25,177.25],[220.9,167.57],[220.41,165.17],[218.83,177.25],[219.98,173.63],[219.72,169.87],[216.93,175.49],[217.69,171.12],[216.47,173.22],[216.08,171.03],[214.09,173.61],[214.44,171.86],[212.58,172.84],[144.65,186.77],[147.88,177.36],[150.89,168.53],[135.0,186.77],[138.3,177.41],[141.48,168.53],[144.65,159.24],[125.35,186.77],[128.81,177.53],[131.83,168.52],[135.0,159.24],[115.71,186.77],[118.9,177.21],[109.91,178.98],[106.06,186.77],[122.19,168.63],[125.35,159.24],[101.37,179.83],[96.83,186.77],[103.62,173.74],[111.23,168.88],[115.71,159.24],[88.31,186.77],[92.84,180.55],[86.55,181.17],[96.56,173.41],[101.66,166.35],[106.06,159.24],[81.59,178.56],[87.69,173.36],[92.78,166.31],[96.83,159.24],[77.96,171.91],[88.31,159.24]],
    [[578.22,180.37],[582.71,181.59],[577.91,185.41],[580.28,177.38],[585.36,176.06],[585.36,169.94],[580.24,173.09],[580.31,168.55],[582.71,164.41],[578.09,165.55],[577.91,160.59],[574.65,181.61],[571.94,186.77],[574.71,164.52],[571.94,159.23],[498.62,159.24],[495.45,168.51],[488.54,186.24],[492.1,177.07],[498.62,186.76],[488.54,159.76],[483.76,178.94],[484.14,170.41],[478.56,184.68],[478.56,161.32],[475.74,176.52],[475.0,168.86],[468.8,182.11],[468.8,163.89],[465.75,172.8],[458.76,179.48],[458.76,166.52],[455.41,173.07],[450.3,178.11],[450.3,167.88],[447.28,172.78],[444.7,177.62],[444.7,168.37],[442.54,174.48],[441.17,177.49],[441.17,168.51],[442.7,171.13],[440.32,170.55],[439.88,175.29],[438.95,177.5],[438.67,171.13],[438.95,168.49],[438.04,175.86],[437.48,177.92],[437.22,170.0],[437.48,168.08],[435.77,176.78],[436.35,178.99],[435.67,168.58],[436.35,167.01],[435.74,180.49],[434.16,179.03],[434.83,166.79],[435.74,165.5],[428.06,170.02],[422.18,173.0],[423.59,180.03],[428.56,176.06],[429.44,180.99],[435.75,182.2],[434.36,181.61],[435.14,183.52],[434.27,164.77],[435.76,163.79],[423.59,165.97],[436.36,183.91],[426.66,185.02],[432.63,184.0],[435.37,185.3],[436.37,162.09],[434.22,162.27],[426.66,160.97],[429.67,165.47],[437.47,185.44],[436.94,187.22],[430.16,188.41],[433.92,187.31],[437.47,160.56],[435.84,159.98],[437.47,159.09],[438.91,159.38],[430.17,157.6],[433.39,159.09],[430.85,161.61],[438.9,186.61],[438.53,189.28],[432.79,191.62],[440.95,158.1],[438.62,157.24],[432.8,154.38],[440.94,187.9],[440.84,191.92],[434.43,195.92],[437.26,192.73],[443.87,155.91],[440.84,154.23],[434.43,150.07],[437.12,153.6],[443.87,190.09],[440.1,197.67],[435.73,202.44],[443.87,151.65],[447.99,152.12],[435.73,143.56],[439.91,148.5],[443.87,194.63],[447.98,193.88],[453.38,145.67],[446.31,146.08],[446.27,199.89],[453.37,200.33],[449.55,207.72],[449.62,138.38],[458.59,136.86],[458.59,209.14],[452.82,216.29],[452.94,129.34],[462.21,127.23],[455.12,118.8],[462.21,218.76],[464.14,117.16],[455.05,226.11],[464.13,228.84],[442.5,76.47],[449.5,74.04],[444.86,68.83],[451.03,69.08],[452.2,276.7],[444.86,277.17],[450.86,270.89],[442.49,269.53],[449.07,63.79],[454.75,65.82],[449.06,282.21],[455.26,280.33],[454.37,60.67],[454.37,285.32],[460.99,282.41],[462.3,63.29],[459.83,56.8],[459.82,289.19],[465.37,292.25],[464.43,55.84],[462.73,50.75],[462.73,295.24],[469.82,296.06],[469.83,49.94],[462.55,43.91],[468.95,41.2],[463.64,39.24],[462.54,302.08],[468.95,304.81],[463.65,306.69],[465.45,311.87],[465.47,34.12],[459.5,37.66],[459.48,308.34],[459.59,317.76],[459.6,28.22],[454.23,32.94],[454.22,313.05],[451.71,321.71],[451.73,24.28],[447.58,30.33],[443.79,22.99],[447.57,315.66],[443.78,322.99],[440.41,30.07],[436.73,23.74],[436.72,322.24],[440.4,315.91],[434.23,27.93],[432.46,23.85],[433.59,32.17],[434.18,318.1],[432.45,322.13],[433.59,313.81],[429.12,317.08],[428.28,22.44],[428.89,28.91],[428.49,36.69],[428.27,323.54],[424.5,319.23],[422.5,325.71],[428.48,309.3],[423.08,312.6],[422.52,20.28],[424.31,25.55],[421.37,32.05],[422.5,42.27],[419.68,25.17],[415.25,36.9],[415.92,19.54],[415.69,318.39],[415.9,326.44],[422.49,303.71],[415.34,309.04],[413.47,44.8],[413.45,301.18],[382.73,45.16],[373.91,46.95],[378.41,37.21],[373.89,299.04],[382.71,300.83],[377.88,308.29],[364.63,302.24],[366.44,51.94],[364.43,43.25],[366.42,294.05],[335.67,265.79],[343.11,270.76],[334.93,275.28],[343.13,75.23],[335.69,80.2],[338.02,69.03],[326.9,81.95],[329.59,71.76],[326.88,264.05],[326.6,270.05],[313.13,81.95],[313.54,75.53],[304.34,80.2],[313.11,264.05],[304.33,265.79],[310.71,274.13],[304.6,70.92],[296.9,75.23],[296.88,270.77],[302.06,277.06],[266.12,46.95],[273.59,51.94],[276.4,44.57],[273.57,294.06],[275.83,302.29],[266.11,299.05],[262.73,37.11],[257.3,45.16],[257.29,300.84],[261.98,308.55],[224.53,310.95],[226.55,301.2],[224.1,326.46],[222.06,319.59],[217.5,325.72],[217.01,319.24],[224.11,19.54],[217.51,20.29],[226.56,44.81],[224.15,35.19],[221.38,26.58],[217.53,42.28],[217.51,303.73],[218.43,313.26],[211.74,323.56],[215.62,26.06],[211.75,22.45],[216.94,33.05],[211.54,36.69],[211.53,309.31],[213.79,316.55],[209.54,316.83],[207.54,322.15],[211.35,28.61],[207.56,23.86],[206.43,32.17],[205.88,27.87],[203.3,23.75],[206.42,313.83],[205.55,317.99],[203.28,322.27],[199.62,30.08],[196.23,23.0],[199.6,315.93],[196.22,323.01],[192.44,30.33],[188.3,24.28],[192.43,315.67],[188.28,321.72],[185.8,32.94],[180.43,28.23],[185.79,313.06],[180.42,317.78],[180.54,37.66],[174.56,34.13],[176.3,39.42],[180.52,308.34],[174.55,311.88],[176.29,306.59],[177.47,43.92],[171.07,41.19],[177.47,302.08],[171.06,304.8],[170.19,49.93],[177.29,50.75],[177.28,295.25],[170.19,296.07],[174.65,53.76],[180.19,56.8],[175.65,289.83],[180.18,289.2],[185.65,60.67],[179.42,63.69],[185.14,65.51],[185.64,285.33],[178.22,282.77],[185.36,280.1],[190.95,282.21],[189.02,276.91],[190.95,63.79],[188.32,68.88],[195.15,277.17],[190.53,271.9],[195.16,68.83],[189.57,75.02],[197.51,269.53],[197.52,76.47],[175.88,117.16],[175.87,228.84],[185.29,226.23],[177.8,218.77],[185.73,119.82],[177.8,127.23],[181.42,209.14],[187.39,216.41],[187.42,129.76],[181.42,136.86],[190.58,207.18],[186.63,200.34],[190.59,138.51],[186.63,145.67],[192.02,193.88],[193.99,200.07],[196.13,151.39],[192.02,152.12],[193.72,146.12],[196.13,190.09],[197.24,194.46],[204.28,202.44],[200.29,198.58],[199.02,190.52],[199.06,187.9],[204.28,143.56],[199.94,148.31],[196.13,155.9],[199.2,154.09],[201.13,188.82],[205.58,195.92],[201.1,186.61],[202.44,186.93],[205.58,150.08],[199.06,158.1],[201.44,156.78],[202.06,192.88],[207.21,191.62],[202.54,185.44],[204.13,186.03],[207.21,154.38],[202.77,153.24],[203.13,158.79],[201.09,159.39],[206.83,186.94],[209.84,188.41],[203.64,183.91],[205.76,183.71],[206.29,158.46],[209.84,157.59],[202.53,160.56],[204.67,160.65],[209.29,184.25],[213.35,185.03],[213.35,160.97],[204.25,182.2],[205.75,181.18],[207.5,162.0],[204.86,162.48],[203.64,162.09],[210.62,165.12],[216.41,180.02],[210.7,180.36],[216.42,165.97],[204.26,180.5],[205.14,179.21],[205.65,164.32],[204.25,163.8],[217.82,173.0],[211.64,175.47],[211.0,170.1],[203.66,178.99],[204.08,177.72],[204.26,165.5],[202.52,177.92],[202.79,176.64],[203.66,167.01],[204.3,169.08],[205.82,166.9],[201.06,177.5],[201.93,175.3],[202.14,169.76],[202.52,168.08],[199.93,175.07],[198.84,177.49],[200.21,170.57],[201.06,168.5],[197.34,174.61],[195.3,177.62],[198.84,168.51],[197.38,171.35],[189.71,178.11],[192.76,173.01],[195.3,168.38],[181.24,179.48],[184.55,173.01],[189.71,167.89],[171.2,182.11],[174.52,172.63],[181.24,166.52],[165.2,177.05],[161.44,184.68],[171.2,163.89],[151.47,186.24],[155.74,175.49],[161.44,161.32],[156.02,167.02],[164.22,169.42],[141.39,186.76],[144.92,177.09],[151.47,159.76],[148.18,168.92],[141.39,159.24],[62.09,185.4],[63.85,181.68],[68.06,186.77],[57.29,181.58],[61.59,176.9],[59.39,172.6],[54.64,176.06],[60.26,168.85],[54.64,169.94],[71.07,166.17],[64.22,165.03],[68.06,159.24],[57.29,164.42],[62.09,160.6],[575.11,176.12],[574.99,169.74],[570.58,172.82],[568.52,179.71],[564.62,186.76],[568.71,166.26],[564.62,159.24],[564.08,172.79],[560.02,179.76],[556.09,186.76],[560.4,166.05],[556.09,159.24],[556.26,172.65],[551.43,179.56],[546.86,186.76],[552.03,165.81],[549.56,172.21],[546.86,159.24],[541.94,177.01],[537.21,186.76],[543.29,166.97],[537.21,159.24],[530.85,177.4],[527.56,186.76],[534.13,168.69],[527.56,159.24],[524.25,168.53],[521.16,177.49],[517.91,186.76],[517.91,159.24],[514.7,168.52],[511.47,177.41],[508.27,186.76],[508.27,159.24],[502.06,177.5],[505.09,168.49],[440.37,172.88],[438.53,173.75],[436.85,172.38],[436.95,174.46],[434.94,173.99],[435.15,171.1],[432.95,175.75],[433.79,168.97],[431.93,171.94],[431.87,178.36],[433.0,166.38],[431.6,168.7],[432.52,180.82],[432.74,164.2],[436.24,189.25],[436.16,157.39],[442.23,205.55],[436.81,211.25],[442.28,140.83],[436.82,134.74],[444.39,214.25],[437.9,220.78],[444.36,131.66],[437.9,125.21],[446.26,223.37],[438.95,230.62],[446.05,121.3],[438.95,115.37],[447.22,233.35],[439.94,240.59],[458.4,111.49],[449.48,110.58],[439.94,105.41],[456.17,236.14],[448.14,243.2],[440.86,250.49],[465.12,107.31],[456.82,102.98],[449.27,99.68],[440.86,95.51],[465.11,238.69],[457.21,245.6],[449.17,252.78],[441.71,260.17],[466.03,97.47],[457.71,93.5],[450.65,89.62],[441.71,85.83],[466.03,248.53],[457.63,255.73],[449.55,263.01],[466.9,87.64],[458.79,83.96],[451.08,81.03],[466.89,258.35],[458.97,265.08],[467.73,77.83],[457.86,73.3],[467.72,268.17],[459.08,273.82],[468.5,68.28],[468.5,277.72],[469.19,59.19],[469.18,286.81],[407.65,37.09],[412.62,28.18],[406.64,19.67],[408.74,314.97],[406.63,326.31],[406.14,309.38],[403.56,44.95],[397.72,36.82],[402.34,28.11],[396.5,19.8],[401.04,316.41],[396.48,326.19],[403.55,301.04],[397.37,308.65],[393.15,45.07],[387.93,36.74],[392.24,27.97],[386.32,19.89],[391.72,316.56],[386.3,326.1],[393.14,300.92],[387.41,309.02],[381.99,28.7],[376.13,19.95],[381.71,317.11],[376.12,326.04],[365.93,326.01],[371.17,316.15],[370.38,38.32],[371.47,29.27],[365.94,19.98],[370.33,306.97],[364.6,310.01],[360.65,317.15],[355.73,326.0],[360.61,57.77],[364.72,35.37],[357.31,48.81],[353.24,56.14],[354.78,63.59],[360.97,28.22],[355.75,19.99],[355.86,307.73],[360.59,288.23],[357.41,297.33],[351.62,291.14],[354.76,282.4],[348.94,276.58],[342.04,279.08],[350.62,317.28],[345.53,325.99],[348.96,69.41],[356.29,37.44],[349.26,43.85],[347.94,50.71],[345.7,60.17],[350.79,28.58],[345.54,20.0],[346.04,285.16],[344.34,308.97],[348.6,299.85],[342.99,292.49],[336.24,285.45],[338.67,301.08],[340.1,316.86],[335.32,325.99],[340.89,53.03],[345.91,36.67],[340.38,45.06],[336.02,58.7],[340.49,28.13],[335.33,20.0],[334.38,308.22],[320.0,264.05],[335.12,293.75],[325.84,278.82],[327.96,289.56],[328.9,299.56],[329.89,317.05],[325.11,326.0],[335.52,50.9],[329.6,62.68],[335.93,36.63],[331.37,44.95],[327.57,53.54],[330.23,28.81],[325.12,20.0],[320.02,81.95],[323.63,66.92],[321.47,74.31],[320.99,59.87],[324.42,308.65],[318.46,271.46],[316.51,278.87],[319.18,286.15],[321.79,293.63],[318.79,300.5],[311.32,282.61],[320.0,317.19],[314.9,326.0],[326.01,37.03],[321.38,45.43],[318.46,52.36],[320.01,28.81],[314.91,20.0],[314.22,66.81],[312.42,56.21],[297.09,67.5],[314.52,308.71],[312.67,292.41],[308.62,301.19],[304.07,286.99],[309.79,317.19],[304.68,326.0],[315.87,37.05],[311.09,46.29],[310.1,28.59],[304.7,20.0],[302.76,60.32],[304.37,51.6],[292.96,61.51],[291.07,69.41],[291.06,276.59],[304.95,308.61],[304.46,295.05],[299.55,300.71],[298.98,292.87],[294.22,285.92],[299.48,317.58],[294.47,326.0],[305.65,36.53],[301.05,43.87],[299.32,27.64],[294.49,20.0],[294.86,52.25],[287.15,57.72],[285.25,63.59],[292.09,295.19],[285.23,282.41],[286.9,289.86],[294.46,309.36],[291.02,302.09],[289.57,317.21],[284.27,326.0],[294.4,35.56],[291.6,43.65],[289.08,28.09],[284.28,20.0],[283.79,49.43],[279.42,57.77],[284.25,308.36],[282.88,297.19],[279.4,288.23],[279.1,317.82],[275.24,310.46],[274.07,326.02],[283.61,37.62],[278.68,28.69],[274.08,19.98],[269.57,307.54],[268.51,316.52],[263.88,326.05],[272.5,37.68],[268.4,28.4],[263.89,19.95],[258.14,317.31],[253.7,326.11],[258.38,28.49],[253.71,19.89],[252.48,309.27],[248.23,317.23],[243.52,326.2],[252.67,36.78],[248.33,28.25],[243.53,19.8],[246.88,45.07],[242.68,309.05],[246.86,300.93],[238.43,318.48],[233.37,326.33],[242.76,36.77],[238.24,27.76],[233.38,19.68],[236.47,44.95],[233.12,309.61],[236.45,301.05],[229.3,319.43],[232.61,36.48],[229.15,26.91],[170.83,59.19],[170.82,286.81],[171.51,68.27],[171.51,277.73],[181.81,71.67],[172.29,77.82],[172.29,268.18],[182.09,272.75],[181.55,81.36],[173.12,87.64],[173.11,258.36],[181.22,261.84],[188.85,264.3],[190.59,83.72],[182.34,90.21],[173.98,97.47],[173.98,248.53],[182.18,251.89],[189.04,255.39],[198.3,260.17],[198.3,85.83],[191.36,92.83],[183.05,100.13],[174.89,107.31],[174.89,238.69],[183.12,242.04],[181.71,234.22],[190.22,245.72],[199.15,250.49],[199.15,95.51],[192.09,102.8],[184.12,109.87],[190.54,235.24],[200.07,240.59],[200.07,105.41],[193.02,112.58],[194.07,224.65],[201.06,230.63],[201.06,115.37],[194.07,122.52],[195.72,214.24],[202.11,220.78],[202.11,125.22],[195.74,132.06],[197.63,205.14],[203.19,211.26],[203.2,134.74],[197.68,140.73],[203.95,188.77],[203.78,156.7],[207.35,181.9],[207.01,179.6],[208.33,177.25],[207.97,167.56],[207.49,165.15],[205.91,177.27],[207.06,173.63],[206.8,169.85],[204.03,175.51],[204.79,171.1],[203.57,173.21],[203.18,171.02],[201.2,173.6],[201.55,171.86],[199.69,172.84],[131.74,186.76],[134.97,177.36],[137.98,168.52],[122.09,186.76],[125.39,177.41],[128.57,168.53],[131.74,159.24],[112.44,186.76],[115.9,177.52],[118.92,168.52],[122.09,159.24],[102.79,186.76],[105.98,177.21],[97.0,178.98],[93.15,186.76],[109.28,168.62],[112.44,159.24],[88.45,179.82],[83.91,186.76],[90.7,173.74],[98.32,168.88],[102.79,159.24],[75.39,186.77],[79.92,180.54],[73.64,181.17],[83.64,173.41],[88.74,166.35],[93.15,159.24],[68.67,178.55],[74.78,173.36],[79.86,166.31],[83.91,159.24],[65.05,171.91],[75.39,159.24]],
    [[591.14,180.37],[595.63,181.59],[590.83,185.41],[593.2,177.38],[598.28,176.06],[598.28,169.94],[593.16,173.09],[593.23,168.55],[595.63,164.41],[591.01,165.55],[590.83,160.59],[587.57,181.61],[584.86,186.77],[587.63,164.52],[584.86,159.23],[511.52,159.24],[508.35,168.51],[501.44,186.24],[505.0,177.07],[511.52,186.76],[501.44,159.76],[496.66,178.94],[497.05,170.41],[491.47,184.68],[491.47,161.32],[488.65,176.52],[487.9,168.86],[481.7,182.11],[481.7,163.89],[478.65,172.8],[471.66,179.48],[471.66,166.52],[468.31,173.07],[463.19,178.11],[463.19,167.89],[460.18,172.78],[457.59,177.62],[457.59,168.38],[455.43,174.48],[454.06,177.49],[454.06,168.51],[455.58,171.13],[453.21,170.55],[452.77,175.29],[451.84,177.51],[451.55,171.13],[451.84,168.49],[450.93,175.86],[450.38,177.94],[450.11,169.99],[450.38,168.06],[448.67,176.81],[449.26,179.03],[448.58,168.55],[449.26,166.97],[448.66,180.55],[447.08,179.07],[447.74,166.75],[448.66,165.45],[440.98,170.03],[435.09,173.0],[436.49,179.98],[441.48,176.05],[442.35,180.96],[448.66,182.29],[447.28,181.66],[448.05,183.62],[447.19,164.72],[448.66,163.71],[436.49,166.01],[449.25,184.06],[439.51,184.94],[445.52,184.0],[448.24,185.41],[449.26,161.94],[447.12,162.21],[439.5,161.05],[442.58,165.49],[450.33,185.7],[449.73,187.44],[442.93,188.31],[446.72,187.35],[450.33,160.3],[448.69,159.83],[450.27,158.82],[451.73,158.99],[442.94,157.69],[446.2,159.07],[443.73,161.65],[451.72,187.0],[451.18,189.64],[445.34,191.58],[453.69,157.52],[451.3,156.87],[445.35,154.42],[453.69,188.48],[453.28,192.5],[446.57,195.96],[449.67,193.01],[456.44,155.05],[453.29,153.66],[446.57,150.04],[449.56,153.33],[456.44,190.95],[452.04,198.19],[447.23,202.53],[456.08,150.79],[460.21,150.86],[447.23,143.46],[451.87,148.0],[456.05,195.49],[460.21,195.14],[464.98,143.89],[457.99,144.99],[457.96,200.97],[464.97,202.11],[460.46,209.1],[460.54,136.99],[469.3,134.58],[469.3,211.42],[462.86,217.97],[462.94,127.66],[471.96,124.63],[464.05,116.94],[471.95,221.37],[472.85,114.4],[464.1,227.97],[472.85,231.6],[447.14,76.13],[453.86,72.99],[448.7,68.29],[454.86,67.89],[456.05,278.0],[448.7,277.71],[455.33,272.08],[447.14,269.87],[452.35,62.84],[458.22,64.27],[452.35,283.16],[458.72,281.94],[457.31,59.19],[457.3,286.81],[464.2,284.6],[465.46,60.96],[462.32,54.77],[462.32,291.23],[467.51,294.85],[466.8,53.33],[464.58,48.44],[464.58,297.56],[471.55,299.08],[471.55,46.92],[463.72,41.62],[469.86,38.35],[464.4,36.85],[463.72,304.38],[469.86,307.66],[464.42,309.08],[465.81,314.37],[465.82,31.62],[460.14,35.59],[460.12,310.4],[459.61,319.81],[459.61,26.17],[454.52,31.19],[454.52,314.8],[451.59,323.32],[451.61,22.67],[447.7,28.87],[443.69,21.66],[447.7,317.12],[443.68,324.33],[440.47,28.8],[436.69,22.52],[436.68,323.45],[440.46,317.18],[434.23,26.73],[432.44,22.66],[433.62,30.97],[434.18,319.29],[432.43,323.31],[433.62,315.01],[429.13,318.26],[428.26,21.26],[428.89,27.72],[428.52,35.5],[428.25,324.72],[424.5,320.41],[422.49,326.88],[428.5,310.48],[423.09,313.77],[422.5,19.1],[424.3,24.37],[421.38,30.88],[422.53,41.09],[419.67,24.0],[415.26,35.74],[415.9,18.37],[415.69,319.55],[415.89,327.61],[422.51,304.89],[415.36,310.2],[413.49,43.64],[413.48,302.34],[382.74,44.03],[373.91,45.82],[378.41,36.08],[373.9,300.16],[382.73,301.96],[377.89,309.41],[364.64,303.36],[366.44,50.82],[364.43,42.13],[366.43,295.17],[335.67,266.91],[343.12,271.88],[334.94,276.4],[343.13,74.11],[335.69,79.08],[338.03,67.9],[326.9,80.83],[329.59,70.64],[326.89,265.17],[326.61,271.17],[313.13,80.83],[313.54,74.41],[304.35,79.08],[313.11,265.17],[304.33,266.91],[310.71,275.25],[304.6,69.8],[296.9,74.11],[296.88,271.89],[302.07,278.18],[266.11,45.83],[273.59,50.82],[276.39,43.45],[273.57,295.18],[275.83,303.41],[266.1,300.17],[262.73,35.98],[257.29,44.03],[257.28,301.97],[261.98,309.67],[224.52,312.11],[226.53,302.36],[224.12,327.63],[222.07,320.76],[217.52,326.9],[217.02,320.41],[224.13,18.38],[217.53,19.11],[226.54,43.64],[224.14,34.02],[221.38,25.41],[217.5,41.1],[217.49,304.91],[218.42,314.43],[211.76,324.74],[215.63,24.88],[211.77,21.27],[216.93,31.88],[211.52,35.51],[211.51,310.5],[213.78,317.73],[209.54,318.01],[207.57,323.34],[211.35,27.43],[207.59,22.67],[206.4,30.97],[205.88,26.67],[203.34,22.53],[206.4,315.03],[205.55,319.18],[203.33,323.48],[199.56,28.8],[196.34,21.66],[199.55,317.2],[196.33,324.35],[192.32,28.87],[188.43,22.67],[192.32,317.13],[188.4,323.33],[185.5,31.19],[180.42,26.18],[185.5,314.81],[180.41,319.83],[179.9,35.59],[174.2,31.63],[175.53,37.03],[179.88,310.41],[174.2,314.38],[175.52,308.98],[176.3,41.62],[170.16,38.34],[176.3,304.38],[170.16,307.65],[168.47,46.91],[175.44,48.44],[175.44,297.56],[168.47,299.08],[172.51,51.16],[177.69,54.76],[173.25,292.33],[177.69,291.23],[182.71,59.19],[176.2,61.54],[181.7,63.95],[182.71,286.81],[175.07,285.03],[181.88,281.65],[187.66,283.16],[185.19,278.09],[187.66,62.84],[184.51,67.63],[191.32,277.71],[186.17,272.94],[191.32,68.29],[185.12,73.86],[192.87,269.87],[192.87,76.13],[167.16,114.39],[167.16,231.6],[176.26,228.05],[168.06,221.37],[176.69,118.04],[168.06,124.62],[170.71,211.42],[177.36,218.06],[177.38,128.1],[170.71,134.58],[179.62,208.55],[175.04,202.11],[179.66,137.14],[175.03,143.88],[179.8,195.14],[182.32,201.13],[183.95,150.53],[179.79,150.86],[182.04,145.03],[183.57,190.95],[185.03,195.21],[192.79,202.53],[188.43,199.06],[186.47,191.11],[186.32,188.48],[192.78,143.46],[188.01,147.8],[183.56,155.04],[186.76,153.52],[188.45,189.21],[193.44,195.96],[188.28,187.0],[189.64,187.2],[193.43,150.04],[186.32,157.51],[188.78,156.41],[189.67,193.21],[194.66,191.58],[189.68,185.7],[191.28,186.17],[194.66,154.42],[190.36,152.96],[190.34,158.57],[188.27,158.99],[194.01,186.95],[197.07,188.31],[190.75,184.06],[192.86,183.77],[193.5,158.43],[197.07,157.68],[189.68,160.3],[191.8,160.53],[196.41,184.21],[200.5,184.94],[200.5,161.05],[191.34,182.29],[192.83,181.23],[194.61,161.99],[191.96,162.38],[190.75,161.93],[197.71,165.14],[203.52,179.97],[197.79,180.33],[203.52,166.02],[191.35,180.55],[192.22,179.26],[192.73,164.26],[191.35,163.71],[204.91,172.99],[198.71,175.46],[198.07,170.1],[190.75,179.02],[191.17,177.74],[191.35,165.45],[189.63,177.93],[189.9,176.65],[190.75,166.97],[191.39,169.06],[192.9,166.86],[188.17,177.51],[189.04,175.3],[189.25,169.75],[189.63,168.06],[187.05,175.07],[185.95,177.49],[187.32,170.57],[188.17,168.49],[184.45,174.61],[182.41,177.62],[185.95,168.51],[184.5,171.35],[176.82,178.11],[179.86,173.01],[182.41,168.38],[168.34,179.48],[171.65,173.01],[176.82,167.89],[158.3,182.11],[161.62,172.63],[168.34,166.52],[152.3,177.04],[148.54,184.68],[158.3,163.89],[138.56,186.24],[142.83,175.48],[148.54,161.32],[143.11,167.02],[151.32,169.42],[128.48,186.76],[132.01,177.08],[138.56,159.76],[135.28,168.92],[128.48,159.24],[49.17,185.4],[50.93,181.68],[55.14,186.76],[44.37,181.58],[48.67,176.9],[46.47,172.59],[41.72,176.06],[47.34,168.85],[41.72,169.94],[58.15,166.16],[51.3,165.03],[55.14,159.24],[44.37,164.42],[49.17,160.6],[588.03,176.12],[587.91,169.74],[583.5,172.82],[581.44,179.71],[577.54,186.76],[581.63,166.26],[577.54,159.24],[576.99,172.79],[572.94,179.76],[569.01,186.76],[573.32,166.05],[569.01,159.24],[569.17,172.65],[564.34,179.56],[559.77,186.76],[564.95,165.81],[562.47,172.21],[559.77,159.24],[554.86,177.01],[550.13,186.76],[556.21,166.97],[550.13,159.24],[543.76,177.4],[540.48,186.76],[547.05,168.69],[540.48,159.24],[537.17,168.53],[534.07,177.49],[530.83,186.76],[530.83,159.24],[527.61,168.52],[524.38,177.41],[521.17,186.76],[521.17,159.24],[514.97,177.5],[518.0,168.49],[453.26,172.88],[451.42,173.75],[449.75,172.37],[449.84,174.46],[447.85,174.0],[448.06,171.09],[445.87,175.77],[446.71,168.95],[444.85,171.94],[444.8,178.38],[445.92,166.36],[444.52,168.69],[445.44,180.84],[445.66,164.18],[448.92,189.43],[448.88,157.22],[453.4,206.24],[447.43,211.39],[453.48,140.13],[447.44,134.61],[454.68,215.11],[447.57,220.96],[454.64,130.81],[447.57,125.04],[455.62,224.36],[447.61,230.84],[455.28,120.34],[447.62,115.16],[455.57,234.38],[447.58,240.84],[466.58,109.33],[457.61,109.33],[447.59,105.16],[464.19,238.06],[455.48,244.27],[447.48,250.77],[472.83,104.49],[464.13,101.03],[456.28,98.51],[447.49,95.22],[472.82,241.51],[464.25,247.58],[455.52,253.9],[447.33,260.48],[472.73,94.59],[464.04,91.5],[456.62,88.37],[447.33,85.51],[472.72,251.4],[463.63,257.71],[454.83,264.12],[472.57,84.72],[464.13,81.9],[456.15,79.78],[472.57,261.28],[463.99,267.15],[472.37,74.86],[462.1,71.38],[472.37,271.14],[463.19,275.86],[472.15,65.28],[472.15,280.72],[471.88,56.17],[471.88,289.83],[407.66,35.94],[412.62,27.02],[406.63,18.52],[408.75,316.12],[406.62,327.46],[406.15,310.53],[403.58,43.8],[397.73,35.68],[402.34,26.97],[396.49,18.66],[401.05,317.55],[396.48,327.33],[403.57,302.18],[397.38,309.78],[393.17,43.93],[387.94,35.61],[392.23,26.84],[386.31,18.76],[391.72,317.69],[386.3,327.23],[393.15,302.05],[387.42,310.15],[381.99,27.57],[376.13,18.82],[381.71,318.24],[376.12,327.16],[365.93,327.13],[371.18,317.27],[370.39,37.2],[371.47,28.14],[365.94,18.86],[370.34,308.09],[364.6,311.13],[360.65,318.26],[355.74,327.12],[360.61,56.64],[364.73,34.25],[357.32,47.68],[353.24,55.01],[354.78,62.47],[360.97,27.09],[355.75,18.87],[355.86,308.85],[360.6,289.34],[357.42,298.45],[351.63,292.26],[354.77,283.52],[348.94,277.7],[342.05,280.2],[350.63,318.4],[345.53,327.11],[348.96,68.29],[356.29,36.32],[349.26,42.72],[347.94,49.59],[345.7,59.05],[350.79,27.46],[345.54,18.88],[346.04,286.28],[344.34,310.09],[348.61,300.97],[343.0,293.61],[336.25,286.57],[338.67,302.19],[340.11,317.97],[335.32,327.11],[340.9,51.91],[345.91,35.55],[340.39,43.94],[336.02,57.57],[340.49,27.01],[335.33,18.88],[334.38,309.34],[320.0,265.17],[335.12,294.87],[325.85,279.94],[327.96,290.68],[328.91,300.68],[329.89,318.17],[325.11,327.11],[335.52,49.78],[329.6,61.56],[335.93,35.51],[331.37,43.83],[327.57,52.42],[330.23,27.69],[325.12,18.88],[320.02,80.83],[323.63,65.8],[321.47,73.19],[320.99,58.75],[324.42,309.77],[318.46,272.58],[316.52,279.99],[319.19,287.27],[321.79,294.75],[318.8,301.62],[311.32,283.73],[320.0,318.31],[314.9,327.11],[326.01,35.91],[321.38,44.31],[318.46,51.24],[320.01,27.69],[314.91,18.88],[314.22,65.68],[312.42,55.09],[297.09,66.38],[314.52,309.82],[312.67,293.53],[308.62,302.31],[304.07,288.11],[309.79,318.31],[304.69,327.12],[315.87,35.93],[311.09,45.16],[310.1,27.47],[304.7,18.88],[302.76,59.2],[304.37,50.48],[292.96,60.39],[291.07,68.29],[291.06,277.71],[304.95,309.73],[304.46,296.16],[299.55,301.83],[298.98,293.99],[294.22,287.04],[299.48,318.7],[294.48,327.12],[305.65,35.41],[301.05,42.75],[299.32,26.52],[294.49,18.88],[294.86,51.13],[287.15,56.6],[285.25,62.47],[292.09,296.31],[285.23,283.53],[286.91,290.98],[294.46,310.48],[291.02,303.21],[289.58,318.32],[284.27,327.12],[294.39,34.44],[291.6,42.53],[289.08,26.97],[284.28,18.88],[283.79,48.31],[279.42,56.65],[284.25,309.48],[282.89,298.31],[279.4,289.35],[279.1,318.94],[275.24,311.58],[274.08,327.14],[283.6,36.5],[278.68,27.57],[274.09,18.86],[269.57,308.66],[268.52,317.64],[263.89,327.17],[272.5,36.55],[268.4,27.28],[263.9,18.83],[258.14,318.43],[253.71,327.24],[258.38,27.36],[253.72,18.76],[252.48,310.4],[248.23,318.36],[243.53,327.34],[252.66,35.65],[248.33,27.11],[243.54,18.66],[246.86,43.94],[242.67,310.19],[246.85,302.07],[238.44,319.63],[233.39,327.48],[242.75,35.63],[238.24,26.62],[233.4,18.53],[236.45,43.81],[233.11,310.76],[236.43,302.2],[229.31,320.59],[232.6,35.33],[229.15,25.76],[168.14,56.17],[168.14,289.83],[167.87,65.27],[167.87,280.72],[177.75,69.73],[167.64,74.86],[167.64,271.14],[177.87,274.67],[176.49,79.34],[167.44,84.71],[167.44,261.28],[175.86,263.91],[183.71,265.57],[185.23,82.62],[176.35,88.23],[167.29,94.59],[167.29,251.41],[175.79,253.91],[182.97,256.68],[192.68,260.48],[192.68,85.51],[185.05,91.76],[176.03,98.16],[167.19,104.48],[167.19,241.51],[175.71,244.01],[173.51,236.37],[183.15,246.94],[192.53,250.77],[192.53,95.22],[184.75,101.75],[176.1,107.97],[182.39,236.49],[192.43,240.84],[192.43,105.16],[184.68,111.57],[184.83,225.6],[192.4,230.84],[192.4,115.16],[184.72,121.56],[185.43,215.08],[192.44,220.95],[192.44,125.04],[185.42,131.21],[186.43,205.84],[192.57,211.39],[192.57,134.61],[186.49,140.03],[191.23,188.94],[191.1,156.52],[194.43,181.92],[194.09,179.63],[195.4,177.26],[195.05,167.54],[194.57,165.13],[193.0,177.3],[194.14,173.63],[193.88,169.83],[191.13,175.52],[191.88,171.09],[190.68,173.21],[190.29,171.0],[188.31,173.6],[188.66,171.85],[186.8,172.84],[118.83,186.76],[122.07,177.36],[125.08,168.52],[109.18,186.76],[112.48,177.4],[115.66,168.53],[118.83,159.24],[99.53,186.76],[102.99,177.52],[106.01,168.52],[109.18,159.24],[89.88,186.76],[93.07,177.21],[84.08,178.98],[80.23,186.76],[96.36,168.62],[99.53,159.24],[75.54,179.82],[71.0,186.76],[77.79,173.73],[85.4,168.88],[89.88,159.24],[62.47,186.76],[67.01,180.54],[60.72,181.17],[70.73,173.41],[75.83,166.34],[80.23,159.24],[55.75,178.55],[61.86,173.36],[66.95,166.31],[71.0,159.24],[52.13,171.91],[62.47,159.24]],
    [[604.06,180.37],[608.55,181.59],[603.75,185.41],[606.12,177.38],[611.2,176.06],[611.2,169.94],[606.08,173.09],[606.15,168.55],[608.55,164.41],[603.93,165.55],[603.75,160.59],[600.49,181.61],[597.78,186.77],[600.55,164.52],[597.78,159.23],[524.43,159.24],[521.26,168.51],[514.35,186.24],[517.91,177.07],[524.43,186.76],[514.35,159.76],[509.57,178.94],[509.95,170.41],[504.37,184.68],[504.37,161.32],[501.55,176.52],[500.8,168.86],[494.61,182.11],[494.61,163.89],[491.55,172.8],[484.56,179.48],[484.56,166.52],[481.21,173.07],[476.08,178.11],[476.09,167.89],[473.07,172.78],[470.48,177.62],[470.48,168.38],[468.32,174.48],[466.95,177.49],[466.95,168.51],[468.47,171.13],[466.1,170.55],[465.65,175.29],[464.73,177.52],[464.44,171.12],[464.73,168.48],[463.82,175.87],[463.28,177.96],[463.01,169.97],[463.28,168.04],[461.57,176.83],[462.16,179.06],[461.48,168.52],[462.16,166.94],[461.57,180.6],[460.0,179.11],[460.66,166.71],[461.57,165.39],[453.91,170.04],[448.0,173.0],[449.38,179.93],[454.41,176.04],[455.27,180.93],[461.56,182.38],[460.2,181.72],[460.95,183.72],[460.11,164.66],[461.57,163.61],[449.38,166.06],[462.13,184.22],[452.36,184.85],[458.41,184.02],[461.1,185.54],[462.14,161.78],[460.03,162.15],[452.36,161.14],[455.5,165.51],[463.18,185.97],[462.51,187.68],[455.71,188.22],[459.52,187.39],[463.17,160.03],[461.53,159.68],[463.06,158.55],[464.53,158.59],[455.72,157.78],[459.03,159.05],[456.61,161.69],[464.52,187.4],[463.81,190.01],[457.91,191.53],[466.39,156.93],[463.97,156.5],[457.91,154.47],[466.39,189.07],[465.68,193.05],[458.73,195.96],[462.07,193.27],[468.95,154.19],[465.7,153.1],[458.73,150.04],[461.99,153.08],[468.95,191.8],[463.95,198.65],[458.74,202.53],[468.23,149.97],[472.34,149.64],[458.75,143.46],[463.8,147.55],[468.17,196.31],[472.34,196.35],[476.43,142.21],[469.59,143.99],[469.56,201.97],[476.43,203.79],[471.26,210.32],[471.36,135.76],[479.83,132.5],[479.83,213.5],[472.78,219.39],[472.82,126.23],[481.48,122.31],[472.85,115.44],[481.48,223.69],[481.35,112.03],[473.01,229.47],[481.35,233.97],[451.86,76.58],[458.22,72.76],[452.6,68.62],[458.69,67.59],[459.89,278.43],[452.6,277.38],[459.77,272.47],[451.86,269.42],[455.67,62.82],[461.65,63.64],[455.67,283.17],[462.13,282.62],[460.22,58.68],[460.22,287.32],[467.3,285.83],[468.51,59.6],[464.75,53.76],[464.74,292.24],[469.52,296.37],[469.04,51.87],[466.33,47.22],[466.33,298.78],[473.12,300.97],[473.12,45.02],[464.81,40.47],[470.64,36.69],[465.07,35.66],[464.81,305.52],[470.64,309.32],[465.1,310.27],[466.09,315.64],[466.11,30.34],[460.72,34.72],[460.7,311.28],[459.59,320.63],[459.59,25.35],[454.79,30.64],[454.79,315.35],[451.47,323.72],[451.49,22.26],[447.82,28.6],[443.59,21.51],[447.82,317.38],[443.58,324.47],[440.53,28.71],[436.65,22.49],[436.64,323.48],[440.51,317.26],[434.24,26.72],[432.42,22.65],[433.65,30.95],[434.19,319.3],[432.41,323.32],[433.65,315.03],[429.14,318.26],[428.25,21.25],[428.9,27.72],[428.54,35.49],[428.24,324.72],[424.5,320.4],[422.48,326.87],[428.52,310.49],[423.11,313.77],[422.48,19.1],[424.3,24.37],[421.38,30.88],[422.55,41.09],[419.67,24.0],[415.28,35.75],[415.89,18.38],[415.69,319.54],[415.88,327.59],[422.54,304.89],[415.38,310.19],[413.52,43.65],[413.51,302.33],[382.75,44.07],[373.92,45.87],[378.42,36.13],[373.91,300.11],[382.74,301.91],[377.89,309.36],[364.64,303.31],[366.45,50.87],[364.44,42.18],[366.44,295.12],[335.67,266.86],[343.12,271.83],[334.94,276.35],[343.14,74.16],[335.69,79.13],[338.03,67.95],[326.9,80.88],[329.59,70.69],[326.89,265.11],[326.61,271.12],[313.13,80.88],[313.54,74.45],[304.35,79.13],[313.12,265.12],[304.33,266.86],[310.72,275.2],[304.6,69.85],[296.9,74.16],[296.88,271.84],[302.07,278.13],[266.11,45.87],[273.58,50.87],[276.39,43.5],[273.57,295.13],[275.83,303.36],[266.1,300.12],[262.72,36.03],[257.28,44.07],[257.27,301.93],[261.98,309.62],[224.51,312.1],[226.51,302.35],[224.14,327.61],[222.08,320.74],[217.54,326.89],[217.02,320.4],[224.14,18.39],[217.55,19.11],[226.52,43.66],[224.13,34.03],[221.38,25.42],[217.48,41.1],[217.47,304.91],[218.41,314.43],[211.78,324.74],[215.63,24.88],[211.78,21.26],[216.92,31.88],[211.5,35.5],[211.49,310.51],[213.78,317.72],[209.53,318.02],[207.59,323.35],[211.34,27.43],[207.61,22.66],[206.38,30.95],[205.87,26.66],[203.39,22.5],[206.37,315.05],[205.54,319.2],[203.38,323.5],[199.51,28.72],[196.44,21.51],[199.5,317.29],[196.43,324.49],[192.21,28.6],[188.55,22.26],[192.2,317.4],[188.53,323.73],[185.23,30.64],[180.43,25.36],[185.23,315.35],[180.43,320.64],[179.32,34.72],[173.92,30.35],[174.84,35.83],[179.3,311.28],[173.92,315.65],[174.84,310.17],[175.21,40.48],[169.38,36.68],[175.21,305.52],[169.38,309.31],[166.9,45.01],[173.7,47.21],[173.7,298.78],[166.91,300.98],[170.5,49.63],[175.28,53.75],[170.98,293.79],[175.27,292.24],[179.8,58.68],[173.08,60.34],[178.3,63.31],[179.8,287.31],[172.02,286.34],[178.44,282.26],[184.35,283.17],[181.37,278.38],[184.35,62.82],[180.72,67.26],[187.42,277.37],[181.81,273.17],[187.42,68.62],[180.67,73.52],[188.16,269.42],[188.15,76.58],[158.66,112.02],[158.67,233.97],[167.36,229.52],[158.53,223.69],[167.77,116.61],[158.53,122.3],[160.18,213.5],[167.45,219.46],[167.45,126.7],[160.18,132.49],[168.76,209.76],[163.58,203.79],[168.83,135.92],[163.58,142.2],[167.67,196.35],[170.73,202.1],[171.82,149.71],[167.66,149.64],[170.43,144.03],[171.06,191.8],[172.88,195.93],[181.27,202.53],[176.6,199.48],[173.97,191.68],[173.62,189.07],[181.27,143.46],[176.1,147.34],[171.06,154.19],[174.35,152.96],[175.79,189.6],[181.28,195.95],[175.49,187.4],[176.85,187.48],[181.28,150.04],[173.62,156.92],[176.14,156.04],[177.3,193.52],[182.1,191.53],[176.84,185.96],[178.45,186.32],[182.1,154.46],[177.97,152.69],[177.56,158.34],[175.48,158.59],[181.19,186.96],[184.3,188.22],[177.87,184.22],[179.96,183.83],[180.7,158.39],[184.3,157.77],[176.83,160.03],[178.94,160.41],[183.53,184.17],[187.65,184.86],[187.64,161.14],[178.44,182.38],[179.91,181.28],[181.71,161.98],[179.06,162.28],[177.87,161.77],[184.8,165.17],[190.63,179.92],[184.88,180.3],[190.63,166.06],[178.44,180.6],[179.31,179.3],[179.81,164.2],[178.44,163.61],[192.01,172.99],[185.79,175.45],[185.15,170.11],[177.85,179.05],[178.27,177.77],[178.44,165.39],[176.73,177.95],[177.01,176.67],[177.84,166.93],[178.49,169.03],[179.99,166.81],[175.28,177.51],[176.15,175.31],[176.36,169.74],[176.73,168.04],[174.16,175.07],[173.06,177.49],[174.43,170.56],[175.28,168.48],[171.56,174.6],[169.52,177.62],[173.06,168.5],[171.61,171.35],[163.92,178.11],[166.97,173.01],[169.52,168.37],[155.45,179.47],[158.76,173.0],[163.92,167.89],[145.4,182.1],[148.72,172.62],[155.45,166.52],[139.4,177.04],[135.64,184.68],[145.4,163.89],[125.66,186.23],[129.93,175.48],[135.63,161.32],[130.21,167.02],[138.42,169.42],[115.58,186.76],[119.11,177.08],[125.66,159.76],[122.37,168.92],[115.58,159.24],[36.25,185.39],[38.01,181.67],[42.22,186.76],[31.45,181.58],[35.75,176.9],[33.55,172.59],[28.8,176.06],[34.42,168.84],[28.8,169.94],[45.23,166.16],[38.38,165.03],[42.22,159.24],[31.45,164.42],[36.25,160.6],[600.95,176.12],[600.83,169.74],[596.42,172.82],[594.36,179.71],[590.45,186.76],[594.55,166.26],[590.45,159.24],[589.91,172.79],[585.86,179.76],[581.93,186.76],[586.24,166.05],[581.92,159.24],[582.09,172.65],[577.26,179.56],[572.69,186.76],[577.87,165.81],[575.39,172.21],[572.69,159.24],[567.77,177.01],[563.04,186.76],[569.12,166.97],[563.04,159.24],[556.67,177.4],[553.39,186.76],[559.96,168.69],[553.39,159.24],[550.08,168.53],[546.98,177.49],[543.74,186.76],[543.74,159.24],[540.52,168.52],[537.29,177.41],[534.08,186.76],[534.08,159.24],[527.87,177.5],[530.91,168.49],[466.15,172.87],[464.31,173.75],[462.64,172.37],[462.74,174.47],[460.75,174.01],[460.96,171.07],[458.78,175.78],[459.62,168.93],[457.77,171.93],[457.72,178.39],[458.85,166.33],[457.44,168.68],[458.37,180.87],[458.58,164.15],[461.6,189.62],[461.6,157.04],[464.52,206.8],[458.08,211.33],[464.64,139.57],[458.08,134.66],[464.92,215.74],[457.26,220.85],[464.88,130.18],[457.26,125.15],[464.94,225.04],[456.32,230.67],[464.47,119.71],[456.32,115.32],[463.88,235.0],[455.28,240.61],[474.6,107.62],[465.67,108.52],[455.28,105.39],[472.08,239.53],[462.78,244.82],[454.17,250.48],[480.32,102.16],[471.32,99.6],[463.26,97.9],[454.17,95.52],[480.32,243.84],[471.18,249.01],[461.84,254.41],[453.02,260.11],[479.21,92.32],[470.25,90.13],[462.55,87.77],[453.02,85.89],[479.21,253.68],[469.51,259.02],[460.11,264.5],[478.04,82.5],[469.35,80.56],[461.2,79.28],[478.04,263.49],[468.91,268.45],[476.83,72.71],[466.25,70.31],[476.83,273.28],[467.21,277.04],[475.61,63.2],[475.61,282.79],[474.39,54.17],[474.39,291.83],[407.67,35.96],[412.62,27.04],[406.62,18.54],[408.75,316.1],[406.62,327.44],[406.16,310.5],[403.6,43.83],[397.74,35.71],[402.34,27.0],[396.48,18.69],[401.05,317.52],[396.47,327.29],[403.59,302.16],[397.39,309.75],[393.18,43.97],[387.94,35.65],[392.24,26.88],[386.31,18.8],[391.72,317.65],[386.3,327.18],[393.17,302.02],[387.43,310.11],[381.99,27.62],[376.13,18.87],[381.72,318.19],[376.12,327.11],[365.94,327.08],[371.18,317.22],[370.39,37.25],[371.47,28.19],[365.94,18.91],[370.35,308.04],[364.61,311.08],[360.66,318.21],[355.74,327.06],[360.61,56.69],[364.73,34.3],[357.32,47.73],[353.25,55.06],[354.79,62.52],[360.97,27.14],[355.75,18.92],[355.87,308.79],[360.6,289.29],[357.43,298.4],[351.63,292.21],[354.77,283.47],[348.95,277.65],[342.05,280.14],[350.63,318.35],[345.54,327.06],[348.96,68.34],[356.3,36.37],[349.26,42.77],[347.94,49.64],[345.7,59.1],[350.79,27.51],[345.54,18.93],[346.05,286.23],[344.35,310.04],[348.61,300.92],[343.0,293.55],[336.25,286.52],[338.68,302.14],[340.11,317.92],[335.33,327.06],[340.9,51.95],[345.92,35.6],[340.39,43.99],[336.03,57.62],[340.49,27.06],[335.33,18.93],[334.39,309.29],[320.0,265.11],[335.13,294.82],[325.85,279.89],[327.96,290.63],[328.91,300.63],[329.89,318.11],[325.11,327.06],[335.52,49.83],[329.6,61.61],[335.93,35.56],[331.38,43.88],[327.57,52.47],[330.23,27.74],[325.12,18.93],[320.02,80.88],[323.63,65.85],[321.47,73.24],[320.99,58.8],[324.42,309.71],[318.46,272.53],[316.52,279.94],[319.19,287.22],[321.8,294.7],[318.8,301.57],[311.32,283.68],[320.01,318.25],[314.9,327.06],[326.02,35.96],[321.38,44.36],[318.46,51.29],[320.02,27.74],[314.91,18.93],[314.22,65.73],[312.42,55.14],[297.09,66.43],[314.53,309.77],[312.67,293.48],[308.62,302.26],[304.08,288.06],[309.79,318.25],[304.69,327.06],[315.88,35.98],[311.09,45.21],[310.1,27.52],[304.7,18.93],[302.76,59.25],[304.37,50.52],[292.96,60.44],[291.07,68.34],[291.06,277.66],[304.96,309.67],[304.46,296.11],[299.55,301.78],[298.98,293.94],[294.23,286.99],[299.48,318.65],[294.48,327.06],[305.65,35.46],[301.05,42.8],[299.32,26.57],[294.49,18.93],[294.86,51.18],[287.15,56.65],[285.25,62.52],[292.09,296.26],[285.23,283.48],[286.91,290.93],[294.46,310.43],[291.02,303.15],[289.58,318.27],[284.28,327.07],[294.39,34.49],[291.6,42.58],[289.08,27.02],[284.28,18.93],[283.79,48.36],[279.42,56.7],[284.25,309.43],[282.88,298.25],[279.41,289.3],[279.11,318.88],[275.24,311.53],[274.08,327.09],[283.6,36.55],[278.68,27.62],[274.09,18.91],[269.56,308.6],[268.52,317.59],[263.89,327.12],[272.49,36.6],[268.4,27.32],[263.9,18.88],[258.14,318.38],[253.72,327.2],[258.39,27.41],[253.72,18.8],[252.47,310.35],[248.23,318.32],[243.54,327.31],[252.66,35.69],[248.33,27.15],[243.55,18.7],[246.85,43.97],[242.67,310.15],[246.84,302.03],[238.44,319.59],[233.4,327.45],[242.74,35.66],[238.24,26.65],[233.41,18.55],[236.43,43.83],[233.1,310.73],[236.42,302.17],[229.31,320.56],[232.59,35.35],[229.15,25.78],[165.63,54.16],[165.63,291.83],[164.41,63.2],[164.41,282.79],[173.77,68.65],[163.19,72.71],[163.19,273.28],[173.73,275.74],[171.52,78.08],[161.98,82.5],[161.98,263.49],[170.62,265.24],[178.59,266.08],[179.88,82.24],[170.47,86.91],[160.81,92.31],[160.81,253.68],[169.52,255.3],[176.95,257.32],[187.0,260.11],[187.0,85.89],[178.76,91.32],[169.13,96.76],[159.7,102.15],[159.7,243.84],[168.43,245.46],[165.46,238.07],[176.13,247.62],[185.85,250.47],[185.85,95.52],[177.44,101.22],[168.2,106.53],[174.31,237.3],[184.74,240.6],[184.73,105.39],[176.37,110.97],[175.64,226.22],[183.69,230.67],[183.69,115.32],[175.41,120.91],[175.19,215.7],[182.75,220.85],[182.75,125.15],[175.14,130.58],[175.27,206.42],[181.93,211.33],[181.93,134.66],[175.33,139.46],[178.53,189.11],[178.43,156.33],[181.51,181.94],[181.16,179.66],[182.48,177.27],[182.12,167.52],[181.64,165.1],[180.09,177.32],[181.23,173.63],[180.97,169.82],[178.24,175.53],[178.98,171.07],[177.78,173.21],[177.39,170.99],[175.43,173.6],[175.77,171.85],[173.92,172.83],[105.92,186.76],[109.16,177.36],[112.17,168.52],[96.27,186.76],[99.57,177.4],[102.75,168.53],[105.92,159.24],[86.62,186.76],[90.08,177.52],[93.1,168.52],[96.27,159.24],[76.97,186.76],[80.16,177.21],[71.17,178.97],[67.32,186.76],[83.45,168.62],[86.62,159.24],[62.62,179.82],[58.08,186.76],[64.87,173.73],[72.49,168.88],[76.97,159.24],[49.55,186.76],[54.09,180.54],[47.8,181.16],[57.81,173.41],[62.91,166.34],[67.32,159.24],[42.83,178.55],[48.94,173.36],[54.03,166.31],[58.08,159.24],[39.21,171.91],[49.55,159.24]],
    [[616.98,180.37],[621.47,181.59],[616.67,185.41],[619.04,177.38],[624.12,176.06],[624.12,169.94],[619.0,173.09],[619.07,168.55],[621.47,164.41],[616.85,165.55],[616.67,160.59],[613.41,181.61],[610.7,186.77],[613.47,164.52],[610.7,159.23],[537.34,159.24],[534.16,168.51],[527.25,186.24],[530.81,177.07],[537.34,186.76],[527.25,159.76],[522.47,178.94],[522.86,170.41],[517.28,184.68],[517.28,161.32],[514.45,176.52],[513.7,168.86],[507.51,182.11],[507.51,163.89],[504.45,172.8],[497.46,179.47],[497.46,166.52],[494.1,173.07],[488.98,178.11],[488.98,167.89],[485.96,172.78],[483.37,177.62],[483.37,168.38],[481.2,174.48],[479.84,177.49],[479.84,168.51],[481.36,171.13],[478.98,170.54],[478.54,175.3],[477.62,177.52],[477.33,171.12],[477.62,168.48],[476.71,175.88],[476.17,177.98],[475.9,169.96],[476.17,168.02],[474.47,176.86],[475.06,179.1],[474.38,168.49],[475.07,166.9],[474.47,180.66],[472.91,179.15],[473.57,166.66],[474.47,165.33],[466.83,170.05],[460.9,173.0],[462.27,179.89],[467.33,176.04],[468.18,180.9],[474.46,182.48],[473.12,181.78],[473.84,183.82],[473.03,164.61],[474.46,163.52],[462.27,166.11],[475.0,184.39],[465.22,184.77],[471.31,184.03],[473.96,185.67],[475.01,161.61],[472.92,162.08],[465.21,161.22],[468.41,165.53],[476.01,186.25],[475.27,187.92],[468.49,188.13],[472.33,187.45],[476.0,159.76],[474.36,159.52],[475.83,158.27],[477.3,158.17],[468.51,157.88],[471.85,159.02],[469.49,161.72],[477.29,187.82],[476.43,190.37],[470.48,191.48],[479.05,156.33],[476.62,156.13],[470.49,154.52],[479.05,189.67],[478.04,193.6],[470.89,195.92],[474.46,193.52],[481.39,153.35],[478.07,152.55],[470.89,150.07],[474.41,152.84],[481.39,192.65],[475.83,199.06],[470.27,202.43],[480.31,149.18],[484.36,148.46],[470.27,143.56],[475.69,147.16],[480.23,197.09],[484.36,197.54],[487.73,140.63],[481.11,143.08],[481.08,202.88],[487.73,205.36],[481.96,211.38],[482.06,134.7],[490.16,130.61],[490.17,215.39],[482.57,220.56],[482.58,125.06],[490.79,120.29],[481.52,114.32],[490.79,225.7],[489.63,110.06],[481.79,230.62],[489.62,235.93],[456.66,77.8],[462.59,73.35],[456.57,69.81],[462.52,68.16],[463.71,277.99],[456.57,276.19],[464.22,272.05],[456.66,268.2],[459.03,63.73],[465.06,63.92],[459.03,282.27],[465.5,282.39],[463.12,59.14],[463.12,286.86],[470.31,286.12],[471.46,59.19],[467.1,53.77],[467.1,292.23],[471.42,296.83],[471.17,51.44],[467.99,47.08],[467.99,298.91],[474.54,301.76],[474.53,44.23],[465.83,40.48],[471.32,36.21],[465.68,35.66],[465.83,305.51],[471.32,309.8],[465.71,310.28],[466.31,315.71],[466.32,30.28],[461.26,35.02],[461.25,310.97],[459.56,320.24],[459.55,25.75],[455.04,31.28],[455.05,314.71],[451.35,322.93],[451.38,23.06],[447.93,29.52],[443.5,22.55],[447.93,316.47],[443.49,323.43],[440.58,29.8],[436.62,23.64],[436.61,322.33],[440.57,316.17],[434.25,27.88],[432.41,23.82],[433.67,32.1],[434.2,318.14],[432.4,322.15],[433.68,313.87],[429.15,317.1],[428.24,22.42],[428.91,28.89],[428.56,36.65],[428.23,323.55],[424.5,319.23],[422.47,325.7],[428.55,309.33],[423.12,312.6],[422.47,20.28],[424.29,25.54],[421.4,32.06],[422.57,42.26],[419.66,25.18],[415.29,36.93],[415.88,19.57],[415.69,318.35],[415.87,326.41],[422.56,303.72],[415.39,309.01],[413.54,44.83],[413.53,301.15],[382.76,45.28],[373.93,47.08],[378.43,37.34],[373.92,298.9],[382.75,300.7],[377.9,308.14],[364.65,302.09],[366.45,52.08],[364.44,43.39],[366.44,293.9],[335.68,265.65],[343.12,270.62],[334.94,275.13],[343.14,75.37],[335.69,80.34],[338.03,69.17],[326.91,82.09],[329.59,71.9],[326.89,263.9],[326.61,269.9],[313.13,82.09],[313.54,75.67],[304.35,80.34],[313.12,263.9],[304.33,265.65],[310.72,273.98],[304.6,71.06],[296.9,75.37],[296.89,270.62],[302.07,276.92],[266.1,47.09],[273.58,52.08],[276.39,44.72],[273.57,293.91],[275.83,302.15],[266.09,298.91],[262.72,37.24],[257.27,45.28],[257.26,300.71],[261.97,308.41],[224.5,310.91],[226.49,301.16],[224.15,326.43],[222.08,319.56],[217.55,325.72],[217.02,319.23],[224.15,19.57],[217.56,20.29],[226.5,44.84],[224.12,35.21],[221.39,26.6],[217.46,42.27],[217.45,303.73],[218.4,313.25],[211.79,323.57],[215.64,26.06],[211.8,22.44],[216.91,33.05],[211.48,36.66],[211.47,309.34],[213.78,316.55],[209.52,316.85],[207.61,322.18],[211.34,28.6],[207.62,23.83],[206.35,32.11],[205.87,27.82],[203.42,23.65],[206.35,313.89],[205.53,318.04],[203.41,322.35],[199.46,29.81],[196.53,22.55],[199.45,316.19],[196.52,323.44],[192.1,29.52],[188.67,23.06],[192.1,316.48],[188.65,322.93],[184.98,31.28],[180.48,25.76],[184.98,314.71],[180.47,320.24],[178.78,35.02],[173.71,30.29],[174.23,35.82],[178.76,310.97],[173.7,315.71],[174.22,310.19],[174.19,40.48],[168.71,36.2],[174.2,305.51],[168.71,309.78],[165.49,44.23],[172.03,47.08],[172.04,298.91],[165.49,301.76],[168.6,49.17],[172.92,53.76],[168.81,294.21],[172.92,292.22],[176.91,59.13],[170.05,60.09],[174.93,63.58],[176.91,286.85],[169.07,286.69],[175.03,281.97],[181.0,282.26],[177.54,277.81],[181.0,63.73],[176.92,67.76],[183.45,276.18],[177.43,272.58],[183.45,69.81],[176.23,73.99],[183.36,268.19],[183.36,77.8],[150.39,110.05],[150.39,235.93],[158.59,230.63],[149.22,225.7],[158.98,115.54],[149.22,120.28],[149.85,215.39],[157.67,220.6],[157.65,125.55],[149.85,130.6],[158.0,210.81],[152.28,205.36],[158.1,134.88],[152.28,140.63],[155.65,197.53],[159.22,202.98],[159.76,148.93],[155.64,148.46],[158.91,143.12],[158.62,192.65],[160.78,196.61],[169.75,202.43],[164.81,199.83],[161.5,192.25],[160.96,189.66],[169.74,143.56],[164.22,146.94],[158.62,153.34],[161.99,152.42],[163.15,189.99],[169.12,195.91],[162.72,187.82],[164.09,187.77],[169.12,150.07],[160.96,156.32],[163.53,155.67],[164.95,193.82],[169.52,191.47],[164.01,186.24],[165.62,186.49],[169.52,154.52],[165.58,152.45],[164.8,158.1],[162.71,158.17],[168.37,186.97],[171.51,188.12],[165.0,184.38],[167.07,183.9],[167.9,158.35],[171.51,157.86],[164.0,159.75],[166.09,160.28],[170.65,184.13],[174.79,184.77],[174.78,161.22],[165.55,182.48],[167.0,181.34],[168.82,161.96],[166.17,162.17],[165.0,161.6],[171.89,165.19],[177.74,179.87],[171.96,180.28],[177.74,166.1],[165.54,180.66],[166.4,179.34],[166.9,164.13],[165.55,163.51],[179.1,172.99],[172.87,175.44],[172.23,170.11],[164.94,179.09],[165.37,177.8],[165.54,165.33],[163.84,177.97],[164.12,176.68],[164.94,166.9],[165.59,169.0],[167.07,166.77],[162.39,177.52],[163.27,175.31],[163.47,169.73],[163.84,168.02],[161.28,175.07],[160.17,177.49],[161.55,170.56],[162.39,168.47],[158.68,174.6],[156.64,177.61],[160.17,168.5],[158.73,171.35],[151.03,178.1],[154.09,173.01],[156.64,168.37],[142.55,179.47],[145.86,173.0],[151.03,167.89],[132.5,182.1],[135.82,172.62],[142.55,166.52],[126.5,177.04],[122.73,184.68],[132.5,163.89],[112.76,186.23],[117.03,175.48],[122.73,161.32],[117.3,167.02],[125.52,169.42],[102.67,186.75],[106.2,177.08],[112.76,159.76],[109.47,168.92],[102.67,159.24],[23.33,185.39],[25.09,181.67],[29.3,186.76],[18.53,181.57],[22.83,176.89],[20.63,172.59],[15.88,176.06],[21.5,168.84],[15.88,169.94],[32.32,166.16],[25.46,165.03],[29.3,159.24],[18.53,164.42],[23.33,160.6],[613.86,176.12],[613.75,169.74],[609.34,172.82],[607.28,179.71],[603.37,186.76],[607.47,166.26],[603.37,159.24],[602.83,172.79],[598.78,179.76],[594.84,186.76],[599.16,166.05],[594.84,159.24],[595.01,172.65],[590.18,179.56],[585.6,186.76],[590.78,165.81],[588.31,172.21],[585.6,159.24],[580.69,177.01],[575.95,186.76],[582.04,166.97],[575.95,159.24],[569.58,177.4],[566.3,186.76],[572.87,168.69],[566.3,159.24],[562.99,168.53],[559.89,177.49],[556.65,186.76],[556.65,159.24],[553.43,168.52],[550.2,177.41],[546.99,186.76],[546.99,159.24],[540.78,177.5],[543.81,168.49],[479.03,172.87],[477.2,173.76],[475.54,172.37],[475.63,174.48],[473.65,174.01],[473.86,171.06],[471.7,175.79],[472.54,168.9],[470.69,171.93],[470.65,178.41],[471.77,166.3],[470.37,168.67],[471.29,180.89],[471.5,164.13],[474.27,189.81],[474.31,156.85],[475.61,207.22],[468.74,211.1],[475.76,139.13],[468.74,134.9],[475.12,216.15],[466.98,220.47],[475.07,129.77],[466.98,125.53],[474.21,225.4],[465.06,230.14],[473.61,119.4],[465.06,115.86],[472.15,235.2],[463.02,239.9],[482.46,106.35],[473.68,108.15],[463.02,106.09],[479.84,240.54],[470.06,244.86],[460.9,249.6],[487.6,100.34],[478.39,98.7],[470.19,97.83],[460.91,96.4],[487.6,245.66],[477.98,249.88],[468.13,254.3],[458.77,259.06],[485.49,90.65],[476.35,89.39],[468.45,87.83],[458.77,86.94],[485.49,255.35],[475.29,259.68],[465.37,264.15],[483.31,81.0],[474.47,79.96],[466.23,79.52],[483.31,265.0],[473.72,268.99],[481.09,71.38],[470.32,70.09],[481.09,274.61],[471.14,277.36],[478.9,62.04],[478.89,283.95],[476.74,53.19],[476.74,292.81],[407.68,37.15],[412.63,28.23],[406.62,19.74],[408.76,314.91],[406.61,326.24],[406.18,309.31],[403.62,45.02],[397.75,36.91],[402.34,28.19],[396.48,19.89],[401.06,316.32],[396.47,326.09],[403.61,300.96],[397.4,308.55],[393.2,45.17],[387.95,36.86],[392.24,28.08],[386.3,20.01],[391.73,316.44],[386.3,325.97],[393.19,300.81],[387.44,308.9],[382.0,28.83],[376.13,20.08],[381.72,316.98],[376.12,325.9],[365.94,325.86],[371.19,316.0],[370.4,38.46],[371.48,29.41],[365.94,20.12],[370.35,306.83],[364.62,309.86],[360.66,317.0],[355.74,325.85],[360.62,57.91],[364.73,35.51],[357.33,48.95],[353.25,56.28],[354.79,63.73],[360.97,28.36],[355.75,20.14],[355.87,307.58],[360.61,288.08],[357.43,297.19],[351.63,291.0],[354.78,282.26],[348.95,276.44],[342.05,278.93],[350.63,317.13],[345.54,325.84],[348.96,69.55],[356.3,37.59],[349.26,43.99],[347.95,50.85],[345.71,60.31],[350.8,28.73],[345.55,20.14],[346.05,285.02],[344.35,308.82],[348.62,299.71],[343.0,292.34],[336.25,285.3],[338.68,300.93],[340.11,316.71],[335.33,325.84],[340.9,53.17],[345.92,36.81],[340.39,45.21],[336.03,58.84],[340.49,28.27],[335.34,20.14],[334.39,308.07],[320.0,263.9],[335.13,293.61],[325.85,278.67],[327.97,289.41],[328.91,299.41],[329.9,316.9],[325.12,325.85],[335.53,51.05],[329.6,62.82],[335.93,36.77],[331.38,45.1],[327.57,53.68],[330.23,28.95],[325.12,20.15],[320.02,82.09],[323.63,67.06],[321.47,74.45],[320.99,60.01],[324.43,308.5],[318.47,271.32],[316.52,278.73],[319.19,286.0],[321.8,293.48],[318.8,300.36],[311.33,282.47],[320.01,317.04],[314.9,325.85],[326.02,37.17],[321.39,45.57],[318.46,52.5],[320.02,28.95],[314.91,20.15],[314.22,66.95],[312.43,56.35],[297.1,67.64],[314.53,308.56],[312.67,292.26],[308.63,301.04],[304.08,286.84],[309.79,317.04],[304.69,325.85],[315.88,37.2],[311.09,46.43],[310.1,28.73],[304.7,20.15],[302.76,60.46],[304.37,51.74],[292.96,61.65],[291.07,69.55],[291.06,276.44],[304.96,308.46],[304.46,294.9],[299.55,300.56],[298.98,292.72],[294.23,285.77],[299.49,317.43],[294.48,325.85],[305.66,36.68],[301.05,44.01],[299.32,27.79],[294.49,20.15],[294.86,52.39],[287.15,57.86],[285.25,63.73],[292.09,295.04],[285.24,282.26],[286.91,289.71],[294.46,309.21],[291.02,301.94],[289.58,317.05],[284.28,325.85],[294.39,35.71],[291.59,43.79],[289.08,28.24],[284.28,20.14],[283.79,49.57],[279.42,57.91],[284.25,308.21],[282.88,297.04],[279.41,288.09],[279.11,317.67],[275.24,310.31],[274.08,325.87],[283.6,37.77],[278.68,28.83],[274.09,20.13],[269.56,307.39],[268.52,316.37],[263.9,325.91],[272.49,37.82],[268.4,28.54],[263.9,20.09],[258.14,317.17],[253.72,325.98],[258.38,28.62],[253.73,20.01],[252.47,309.14],[248.23,317.11],[243.55,326.1],[252.65,36.9],[248.33,28.36],[243.56,19.9],[246.84,45.18],[242.66,308.95],[246.83,300.82],[238.44,318.4],[233.41,326.26],[242.74,36.87],[238.24,27.85],[233.42,19.74],[236.41,45.03],[233.09,309.54],[236.4,300.98],[229.31,319.37],[232.58,36.54],[229.16,26.97],[163.28,53.18],[163.29,292.81],[161.13,62.04],[161.13,283.95],[169.87,68.43],[158.93,71.38],[158.93,274.61],[169.66,275.97],[166.66,77.58],[156.71,80.99],[156.71,264.99],[165.49,265.85],[173.5,265.86],[174.54,82.58],[164.7,86.26],[154.53,90.64],[154.53,255.34],[163.36,256.07],[170.96,257.32],[181.25,259.05],[181.25,86.94],[172.49,91.49],[162.36,95.92],[152.42,100.33],[152.42,245.66],[161.27,246.38],[157.57,239.33],[169.15,247.75],[179.11,249.59],[179.11,96.4],[170.17,101.2],[160.43,105.55],[166.29,237.67],[177.0,239.9],[177.0,106.09],[168.11,110.8],[166.49,226.52],[174.96,230.13],[174.95,115.86],[166.15,120.58],[164.99,216.1],[173.03,220.46],[173.03,125.52],[164.91,130.17],[164.16,206.86],[171.27,211.1],[171.27,134.89],[164.23,139.02],[165.83,189.29],[165.76,156.14],[168.6,181.96],[168.24,179.68],[169.56,177.28],[169.2,167.5],[168.73,165.08],[167.18,177.34],[168.32,173.63],[168.05,169.8],[165.34,175.54],[166.08,171.06],[164.89,173.21],[164.5,170.98],[162.54,173.6],[162.89,171.84],[161.03,172.83],[93.02,186.75],[96.25,177.36],[99.26,168.52],[83.36,186.75],[86.67,177.4],[89.84,168.53],[93.02,159.24],[73.71,186.75],[77.17,177.52],[80.19,168.52],[83.36,159.24],[64.05,186.76],[67.25,177.2],[58.26,178.97],[54.4,186.76],[70.54,168.62],[73.71,159.24],[49.71,179.82],[45.17,186.76],[51.96,173.73],[59.58,168.88],[64.05,159.24],[36.64,186.76],[41.17,180.54],[34.88,181.16],[44.89,173.41],[50.0,166.34],[54.4,159.24],[29.92,178.55],[36.02,173.36],[41.11,166.31],[45.17,159.24],[26.29,171.91],[36.64,159.24]]
  ],
  pad: [
    [318.44,88.32],
    [318.45,78.01],
    [318.45,69.75],
    [318.45,63.26],
    [318.45,58.28],
    [318.46,54.69],
    [318.46,52.36],
    [318.46,51.24],
    [318.46,51.29],
    [318.46,52.5]
  ],
  principal: [
    [0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,-0.0,-0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,-0.0,0.0,-0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,-0.0,0.0,0.0,-0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,-0.0,-0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],
    [0.015,0.014,0.014,0.013,0.012,0.015,0.012,0.014,0.015,0.021,0.015,0.014,0.014,0.016,0.012,0.013,0.013,0.019,0.014,0.015,0.014,0.02,0.015,0.012,0.046,0.02,0.016,0.013,0.045,0.021,0.021,0.027,0.027,0.031,0.026,0.026,0.032,0.027,0.028,0.03,0.03,0.03,0.03,0.031,0.031,0.031,0.029,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.03,0.033,0.032,0.033,0.032,0.029,0.029,0.036,0.034,0.035,0.034,0.031,0.031,0.038,0.041,0.042,0.039,0.04,0.039,0.044,0.044,0.051,0.062,0.062,0.069,0.068,0.092,0.091,0.105,0.107,0.111,0.11,0.137,0.141,0.124,0.054,0.055,0.085,0.069,0.092,0.082,0.078,0.066,0.099,0.092,0.247,0.088,0.114,0.257,0.099,0.31,0.309,0.543,0.38,0.234,0.547,0.438,0.539,0.508,0.709,0.387,0.601,0.78,0.831,0.669,0.425,0.875,0.836,0.75,0.414,0.687,0.697,0.414,1.38,0.632,0.788,0.82,0.431,0.611,0.997,1.231,0.882,0.556,0.435,0.093,0.463,0.35,0.625,0.471,0.63,1.968,0.642,1.359,1.18,0.399,0.732,0.7,0.963,1.851,1.208,0.354,0.991,0.796,0.654,0.534,2.75,1.003,0.842,0.681,1.872,1.005,0.773,0.712,2.727,0.807,0.483,1.35,1.26,0.932,0.747,3.335,0.548,1.382,0.636,1.645,0.654,3.348,0.457,3.252,0.9,1.021,1.059,1.588,0.932,3.191,0.779,1.235,0.793,1.955,0.761,2.013,1.243,0.463,1.596,1.151,1.84,1.009,2.122,0.776,1.455,1.263,0.739,0.862,1.408,0.917,1.243,0.666,1.351,0.954,1.397,0.611,0.597,0.708,0.749,0.4,0.612,0.955,0.541,0.759,0.661,0.443,0.951,0.468,0.715,0.264,0.205,0.231,0.504,0.726,0.615,0.278,0.196,0.227,0.614,0.235,0.353,0.13,0.104,0.151,0.228,0.353,0.371,0.118,0.108,0.149,0.37,0.127,0.174,0.076,0.056,0.109,0.128,0.176,0.244,0.087,0.072,0.057,0.094,0.111,0.245,0.089,0.103,0.053,0.039,0.09,0.185,0.081,0.05,0.061,0.053,0.075,0.186,0.064,0.065,0.043,0.039,0.077,0.167,0.07,0.077,0.047,0.024,0.066,0.167,0.05,0.05,0.037,0.038,0.063,0.14,0.034,0.062,0.043,0.028,0.052,0.137,0.04,0.044,0.054,0.03,0.039,0.11,0.024,0.05,0.047,0.041,0.028,0.038,0.042,0.036,0.106,0.036,0.028,0.036,0.037,0.044,0.037,0.081,0.007,0.046,0.035,0.041,0.044,0.041,0.039,0.079,0.006,0.042,0.036,0.043,0.043,0.041,0.07,0.01,0.025,0.047,0.027,0.069,0.009,0.033,0.048,0.036,0.101,0.021,0.056,-0.009,0.107,0.06,0.011,0.058,0.141,0.174,0.042,0.114,0.151,0.092,0.222,0.149,0.096,0.225,0.15,0.123,0.546,0.488,0.476,0.316,0.521,0.361,0.323,0.323,0.65,1.161,1.121,0.631,0.719,1.378,1.349,0.714,1.393,0.605,0.611,1.431,0.654,0.415,1.385,0.627,0.41,1.343,0.141,0.297,0.501,0.119,0.492,0.288,0.594,0.272,0.097,0.311,0.098,0.661,0.073,0.265,0.218,0.107,0.264,0.092,0.049,0.064,0.066,0.104,0.08,0.027,0.19,0.106,0.141,0.08,0.079,0.043,0.079,0.079,0.081,0.036,0.023,0.037,0.017,0.081,0.071,0.072,0.109,0.054,0.016,-0.005,0.054,0.033,0.02,0.009,0.029,0.11,0.056,0.055,0.111,0.048,0.012,0.048,0.001,0.036,0.012,0.0,0.031,0.111,0.05,0.05,0.111,0.039,0.011,0.039,0.009,0.034,0.011,0.007,0.033,0.11,0.041,0.041,0.011,0.019,0.036,0.025,0.129,0.03,0.011,0.019,0.033,0.027,0.127,0.032,0.035,0.041,0.042,0.085,0.016,0.015,0.017,0.083,0.037,0.039,0.034,0.045,0.03,0.02,0.027,0.014,0.015,0.018,0.031,0.027,0.043,0.031,0.044,0.028,0.022,0.01,0.023,0.032,0.013,0.012,0.009,0.046,0.026,0.03,0.019,0.027,0.027,0.016,0.02,0.022,0.011,0.013,0.009,0.022,0.018,0.016,0.016,0.011,0.022,0.018,0.005,0.01,0.016,0.011,0.015,0.019,0.02,0.008,0.008,0.004,0.004,0.01,0.011,0.019,0.022,0.018,0.022,0.021,0.019,0.015,0.016,0.007,0.008,0.004,0.01,0.004,0.014,0.011,0.004,0.005,0.007,0.018,0.016,0.009,0.011,0.013,0.014,0.015,0.014,0.015,0.006,0.007,0.005,0.005,0.005,0.001,0.018,0.015,0.01,0.012,0.014,0.012,0.015,0.015,0.015,0.014,0.015,0.004,0.005,0.001,0.01,0.005,0.008,0.008,0.005,0.007,0.012,0.012,0.004,0.009,0.009,0.01,0.01,0.013,0.013,0.013,0.012,0.012,0.008,0.008,0.004,0.01,0.012,0.002,0.002,-0.0,0.009,0.008,0.012,0.012,0.014,0.013,0.002,0.003,-0.0,0.007,0.01,0.01,0.008,0.009,0.013,0.013,0.005,0.011,0.008,0.008,0.012,0.014,0.013,0.012,0.012,0.004,0.01,0.01,0.012,0.015,0.002,0.003,0.001,0.007,0.007,0.012,0.012,0.013,0.002,0.002,0.001,0.011,0.011,0.014,0.014,0.015,0.017,0.01,0.012,0.01,0.009,0.009,0.014,0.016,0.015,0.015,0.018,0.015,0.015,0.016,0.011,0.004,0.005,0.004,0.009,0.008,0.015,0.014,0.004,0.004,0.005,0.015,0.018,0.017,0.021,0.016,0.019,0.019,0.021,0.019,0.022,0.016,0.02,0.014,0.011,0.022,0.008,0.008,0.009,0.013,0.01,0.018,0.02,0.007,0.008,0.01,0.025,0.027,0.027,0.021,0.021,0.018,0.027,0.019,0.027,0.027,0.02,0.011,0.012,0.031,0.018,0.021,0.019,0.018,0.011,0.012,0.018,0.045,0.042,0.031,0.045,0.025,0.045,0.031,0.04,0.015,0.015,0.034,0.026,0.026,0.032,0.013,0.018,0.029,0.084,0.044,0.034,0.083,0.039,0.031,0.011,0.019,0.034,0.029,0.035,0.012,0.017,0.034,0.128,0.04,0.128,0.039,0.011,0.008,0.033,0.038,0.038,0.011,0.009,0.035,0.11,0.048,0.111,0.048,0.013,0.001,0.035,0.048,0.048,0.012,0.002,0.034,0.111,0.053,0.111,0.053,0.019,-0.004,0.037,0.052,0.052,0.018,-0.003,0.037,0.108,0.073,0.108,0.07,0.049,0.008,0.05,0.095,0.072,0.074,0.054,0.048,0.009,0.086,0.135,0.056,0.083,0.081,0.249,0.076,0.23,0.091,0.092,0.11,0.159,0.066,0.276,0.244,0.179,0.054,0.113,0.356,0.188,0.097,0.131,0.202,0.512,0.652,0.3,0.415,0.449,0.713,0.231,0.444,1.348,0.611,0.602,1.376,0.655,0.608,1.429,0.714,1.393,0.719,1.35,0.629,1.378,0.65,1.125,0.323,0.379,1.159,0.323,0.328,0.5,0.505,0.128,0.467,0.478,0.106,0.22,0.14,0.224,0.148,0.101,0.158,0.122,0.061,0.035,0.169,0.147,0.061,0.009,0.04,0.102,0.058,-0.016,0.018,0.031,0.101,0.046,0.039,0.048,0.041,0.008,0.037,0.046,0.071,0.069,0.011,0.028,0.045,0.046,0.041,0.036,0.043,0.036,0.045,0.006,0.036,0.079,0.083,0.006,0.034,0.042,0.043,0.037,0.044,0.034,0.039,0.027,0.038,0.106,0.111,0.026,0.025,0.053,0.048,0.038,0.054,0.033,0.037,0.039,0.042,0.137,0.141,0.035,0.168,0.072,0.062,0.026,0.053,0.041,0.065,0.036,0.039,0.048,0.048,0.166,0.185,0.075,0.026,0.056,0.076,0.066,0.046,0.079,0.045,0.04,0.058,0.058,0.185,0.243,0.085,0.091,0.057,0.076,0.05,0.093,0.055,0.044,0.083,0.095,0.246,0.371,0.128,0.062,0.176,0.112,0.074,0.113,0.075,0.056,0.124,0.176,0.372,0.626,0.21,0.344,0.113,0.154,0.125,0.153,0.127,0.107,0.237,0.357,0.616,0.48,0.997,0.415,0.864,0.196,0.704,0.236,0.286,1.367,0.232,0.28,0.717,0.205,0.729,0.94,0.594,0.895,1.356,1.119,0.338,0.409,0.687,2.023,1.267,0.417,0.587,0.698,1.252,1.411,0.784,0.784,1.761,0.637,1.439,3.149,0.991,0.513,0.728,0.87,1.452,1.273,2.087,0.79,1.032,1.19,1.86,3.369,0.447,1.023,0.741,0.837,2.115,0.552,3.314,0.418,0.977,1.087,1.537,2.716,1.295,0.834,0.53,1.388,0.595,1.655,0.721,3.257,0.815,0.838,0.768,1.294,0.916,1.002,1.857,1.229,0.716,0.712,0.969,0.977,0.687,1.128,1.802,1.083,2.78,0.718,0.595,0.488,0.664,0.606,0.539,0.358,0.399,1.208,0.57,1.013,0.958,0.535,-0.081,0.469,0.614,0.628,0.4,1.34,0.872,0.404,1.991,0.623,0.754,0.382,0.809,0.812,0.694,0.528,0.669,0.689,0.592,0.8,0.724,0.812,1.408,0.609,0.337,0.42,0.569,0.633,0.34,0.602,0.277,0.585,0.328,0.846,0.383,0.094,0.267,0.092,0.057,0.263,0.327,0.078,0.378,0.108,0.083,0.081,0.053,0.08,0.089,0.097,0.075,0.11,0.139,0.124,0.054,0.14,0.091,0.106,0.111,0.106,0.062,0.07,0.092,0.068,0.043,0.039,0.051,0.062,0.046,0.031,0.042,0.039,0.041,0.039,0.038,0.029,0.035,0.035,0.034,0.031,0.036,0.03,0.032,0.033,0.032,0.029,0.033,0.031,0.031,0.031,0.031,0.03,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.031,0.017,0.034,0.03,0.059,0.029,0.03,0.03,0.031,0.03,0.031,0.031,0.031,0.04,0.015,0.027,0.025,0.02,0.03,0.025,0.03,0.025,0.031,0.03,0.027,0.025,0.025,0.023,0.022,0.025,0.021,0.034,0.025,0.025,0.027,0.025,0.022,0.026,0.06,0.028,0.027,0.026,0.028,0.016],
    [0.026,0.024,0.025,0.023,0.021,0.026,0.022,0.025,0.027,0.037,0.027,0.024,0.025,0.029,0.022,0.023,0.023,0.034,0.025,0.026,0.024,0.035,0.027,0.022,0.08,0.035,0.029,0.023,0.08,0.037,0.037,0.048,0.048,0.056,0.046,0.046,0.057,0.048,0.049,0.054,0.054,0.053,0.054,0.054,0.055,0.055,0.052,0.054,0.055,0.055,0.055,0.055,0.055,0.054,0.055,0.054,0.055,0.055,0.055,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.055,0.054,0.055,0.054,0.054,0.055,0.054,0.054,0.058,0.056,0.058,0.056,0.051,0.051,0.063,0.061,0.062,0.061,0.055,0.055,0.067,0.072,0.075,0.069,0.07,0.069,0.078,0.078,0.09,0.11,0.109,0.123,0.121,0.165,0.164,0.189,0.193,0.2,0.198,0.251,0.257,0.225,0.09,0.092,0.15,0.124,0.165,0.146,0.149,0.133,0.197,0.18,0.485,0.175,0.226,0.505,0.195,0.608,0.607,1.061,0.745,0.459,1.069,0.858,1.053,0.995,1.387,0.759,1.178,1.528,1.64,1.314,0.837,1.718,1.651,1.474,0.822,1.357,1.364,0.815,2.753,1.244,1.569,1.621,0.866,1.213,1.978,2.473,1.744,1.126,0.865,0.156,0.92,0.675,1.189,0.915,1.207,4.007,1.305,2.712,2.327,0.817,1.574,1.396,1.951,3.771,2.377,0.675,1.94,1.596,1.245,1.036,5.647,1.908,1.642,1.323,3.722,1.937,1.663,1.402,5.6,1.575,1.035,2.66,2.419,1.774,1.454,6.871,1.294,2.61,1.191,3.107,1.47,6.894,0.942,6.625,1.968,1.904,2.143,3.005,1.778,6.498,1.664,2.511,1.422,3.686,1.387,4.032,2.609,1.141,3.187,2.137,3.468,1.861,4.244,1.579,2.802,2.518,1.455,1.608,2.796,1.864,2.398,1.32,2.685,1.784,2.774,1.218,1.168,1.376,1.489,0.752,1.222,1.878,1.062,1.511,1.285,0.835,1.873,0.925,1.396,0.514,0.401,0.437,0.995,1.418,1.201,0.541,0.382,0.429,1.198,0.463,0.69,0.249,0.201,0.287,0.45,0.689,0.719,0.226,0.208,0.281,0.718,0.251,0.341,0.144,0.107,0.205,0.252,0.344,0.472,0.172,0.137,0.109,0.185,0.208,0.473,0.176,0.202,0.099,0.073,0.17,0.357,0.159,0.094,0.122,0.102,0.141,0.36,0.127,0.129,0.08,0.073,0.144,0.323,0.137,0.149,0.088,0.044,0.124,0.322,0.099,0.099,0.069,0.072,0.117,0.27,0.07,0.121,0.08,0.053,0.096,0.265,0.08,0.087,0.099,0.055,0.074,0.214,0.05,0.099,0.086,0.076,0.051,0.07,0.077,0.064,0.206,0.065,0.057,0.071,0.069,0.079,0.066,0.158,0.021,0.081,0.062,0.08,0.079,0.074,0.068,0.153,0.017,0.073,0.068,0.076,0.078,0.072,0.132,0.011,0.037,0.084,0.041,0.13,0.007,0.051,0.085,0.057,0.168,0.037,0.103,0.012,0.178,0.111,-0.008,0.132,0.194,0.294,0.17,0.161,0.255,0.211,0.488,0.331,0.163,0.498,0.333,0.214,1.135,1.029,1.028,0.605,1.106,0.685,0.647,0.653,1.223,2.257,2.183,1.189,1.306,2.599,2.553,1.299,2.603,1.074,1.085,2.67,1.214,0.737,2.538,1.165,0.729,2.463,0.256,0.542,0.918,0.217,0.902,0.525,1.081,0.494,0.175,0.565,0.177,1.201,0.134,0.482,0.394,0.194,0.481,0.167,0.089,0.116,0.119,0.187,0.145,0.048,0.343,0.19,0.253,0.144,0.142,0.078,0.142,0.142,0.146,0.065,0.041,0.068,0.031,0.146,0.128,0.129,0.196,0.097,0.028,-0.008,0.097,0.061,0.037,0.016,0.052,0.197,0.1,0.098,0.199,0.086,0.023,0.086,0.003,0.064,0.022,0.0,0.057,0.199,0.089,0.09,0.199,0.071,0.02,0.071,0.016,0.061,0.02,0.013,0.06,0.198,0.073,0.074,0.02,0.035,0.064,0.046,0.231,0.054,0.019,0.035,0.059,0.049,0.228,0.057,0.062,0.074,0.076,0.153,0.029,0.027,0.031,0.15,0.067,0.07,0.06,0.08,0.054,0.036,0.049,0.026,0.027,0.033,0.056,0.048,0.077,0.055,0.079,0.05,0.04,0.018,0.041,0.057,0.023,0.021,0.017,0.082,0.046,0.054,0.033,0.048,0.048,0.029,0.037,0.039,0.02,0.022,0.017,0.039,0.032,0.029,0.029,0.02,0.04,0.033,0.009,0.019,0.029,0.02,0.027,0.034,0.036,0.014,0.014,0.007,0.008,0.018,0.019,0.034,0.039,0.031,0.039,0.038,0.033,0.026,0.029,0.013,0.015,0.008,0.017,0.007,0.024,0.02,0.007,0.009,0.013,0.032,0.029,0.016,0.02,0.024,0.024,0.027,0.024,0.028,0.012,0.013,0.009,0.008,0.008,0.002,0.032,0.027,0.018,0.022,0.024,0.02,0.027,0.026,0.026,0.025,0.028,0.007,0.009,0.002,0.019,0.009,0.014,0.014,0.009,0.012,0.022,0.022,0.007,0.016,0.015,0.018,0.018,0.023,0.024,0.023,0.022,0.022,0.014,0.014,0.007,0.018,0.022,0.004,0.004,-0.0,0.016,0.015,0.022,0.022,0.024,0.024,0.004,0.004,-0.0,0.013,0.019,0.019,0.014,0.016,0.023,0.024,0.009,0.019,0.013,0.013,0.022,0.024,0.024,0.022,0.022,0.008,0.017,0.018,0.022,0.026,0.004,0.004,0.003,0.013,0.013,0.022,0.022,0.023,0.004,0.003,0.002,0.019,0.02,0.024,0.025,0.028,0.03,0.017,0.021,0.018,0.016,0.015,0.025,0.028,0.027,0.026,0.032,0.027,0.027,0.029,0.019,0.007,0.008,0.008,0.015,0.014,0.027,0.024,0.006,0.007,0.008,0.026,0.033,0.031,0.038,0.029,0.034,0.034,0.038,0.033,0.039,0.03,0.037,0.025,0.02,0.039,0.014,0.015,0.016,0.023,0.018,0.031,0.035,0.013,0.014,0.018,0.045,0.048,0.049,0.038,0.038,0.032,0.048,0.033,0.049,0.049,0.036,0.02,0.022,0.055,0.033,0.038,0.033,0.032,0.021,0.022,0.033,0.082,0.075,0.055,0.081,0.045,0.08,0.056,0.072,0.027,0.027,0.06,0.048,0.046,0.058,0.023,0.032,0.052,0.151,0.079,0.061,0.149,0.07,0.056,0.02,0.034,0.061,0.051,0.063,0.021,0.031,0.062,0.229,0.071,0.23,0.07,0.021,0.015,0.06,0.068,0.068,0.02,0.016,0.063,0.197,0.086,0.199,0.086,0.023,0.003,0.063,0.085,0.085,0.022,0.004,0.062,0.2,0.094,0.199,0.095,0.034,-0.007,0.068,0.094,0.093,0.033,-0.006,0.066,0.194,0.131,0.195,0.126,0.089,0.015,0.09,0.172,0.128,0.133,0.097,0.088,0.016,0.155,0.244,0.102,0.149,0.145,0.45,0.138,0.416,0.165,0.165,0.199,0.288,0.12,0.501,0.444,0.323,0.1,0.205,0.647,0.34,0.176,0.242,0.366,0.937,1.186,0.547,0.738,0.828,1.297,0.427,0.792,2.472,1.136,1.069,2.522,1.217,1.079,2.666,1.299,2.603,1.307,2.555,1.184,2.6,1.222,2.192,0.649,0.716,2.254,0.653,0.629,1.07,1.061,0.224,1.012,1.011,0.186,0.487,0.307,0.492,0.326,0.228,0.27,0.171,0.136,0.165,0.291,0.204,0.112,-0.01,0.064,0.172,0.107,-0.001,0.028,0.048,0.169,0.083,0.069,0.086,0.071,0.006,0.059,0.081,0.133,0.13,0.012,0.043,0.08,0.081,0.075,0.065,0.077,0.065,0.078,0.016,0.068,0.154,0.16,0.019,0.06,0.082,0.078,0.069,0.08,0.062,0.073,0.055,0.075,0.206,0.215,0.053,0.046,0.104,0.088,0.071,0.099,0.061,0.069,0.078,0.083,0.265,0.273,0.072,0.324,0.142,0.121,0.048,0.099,0.077,0.121,0.067,0.074,0.096,0.095,0.321,0.357,0.149,0.048,0.112,0.148,0.123,0.087,0.148,0.084,0.076,0.115,0.115,0.358,0.471,0.168,0.18,0.109,0.142,0.094,0.176,0.103,0.082,0.164,0.188,0.475,0.719,0.253,0.117,0.344,0.211,0.14,0.213,0.141,0.107,0.243,0.344,0.722,1.221,0.415,0.674,0.219,0.291,0.24,0.29,0.243,0.207,0.467,0.699,1.203,0.947,1.959,0.823,1.725,0.383,1.38,0.446,0.553,2.718,0.439,0.544,1.4,0.402,1.451,1.851,1.187,1.825,2.712,2.19,0.673,0.769,1.335,4.056,2.638,0.785,1.147,1.357,2.495,2.8,1.595,1.529,3.503,1.18,2.788,6.428,2.147,1.241,1.433,1.623,2.797,2.591,4.171,1.684,1.912,2.201,3.511,6.929,0.948,2.078,1.348,1.518,3.996,1.254,6.754,1.037,1.87,2.034,2.908,5.584,2.551,1.629,1.132,2.621,1.11,3.132,1.408,6.713,1.751,1.633,1.493,2.483,1.741,1.907,3.784,2.414,1.436,1.416,1.962,1.917,1.328,2.229,3.588,2.087,5.708,1.55,1.132,0.948,1.275,1.153,1.045,0.688,0.759,2.427,1.128,2.009,1.892,1.088,-0.177,0.933,1.211,1.234,0.808,2.677,1.726,0.829,4.047,1.266,1.492,0.752,1.591,1.595,1.37,1.042,1.31,1.347,1.158,1.593,1.421,1.592,2.813,1.199,0.661,0.824,1.115,1.238,0.667,1.177,0.544,1.15,0.644,1.668,0.751,0.187,0.523,0.183,0.117,0.518,0.64,0.154,0.741,0.211,0.147,0.152,0.088,0.155,0.158,0.194,0.132,0.198,0.254,0.226,0.09,0.255,0.164,0.192,0.2,0.192,0.11,0.124,0.164,0.121,0.077,0.069,0.09,0.109,0.08,0.056,0.075,0.069,0.072,0.07,0.067,0.051,0.061,0.062,0.061,0.055,0.063,0.054,0.056,0.058,0.057,0.051,0.058,0.054,0.054,0.054,0.055,0.054,0.055,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.054,0.055,0.054,0.054,0.054,0.054,0.054,0.055,0.055,0.055,0.054,0.054,0.054,0.055,0.029,0.059,0.054,0.104,0.052,0.053,0.052,0.055,0.052,0.054,0.055,0.055,0.071,0.026,0.047,0.044,0.035,0.052,0.045,0.053,0.045,0.055,0.053,0.048,0.044,0.043,0.04,0.039,0.044,0.037,0.059,0.044,0.045,0.048,0.044,0.039,0.045,0.106,0.049,0.048,0.046,0.05,0.027],
    [0.035,0.033,0.034,0.032,0.029,0.035,0.03,0.034,0.036,0.05,0.037,0.033,0.034,0.039,0.03,0.032,0.031,0.046,0.034,0.036,0.033,0.047,0.037,0.03,0.109,0.048,0.039,0.032,0.109,0.05,0.05,0.065,0.065,0.076,0.063,0.062,0.078,0.066,0.066,0.073,0.073,0.072,0.073,0.073,0.075,0.075,0.071,0.074,0.075,0.075,0.075,0.075,0.076,0.074,0.074,0.074,0.074,0.075,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.075,0.074,0.074,0.075,0.073,0.073,0.078,0.077,0.079,0.077,0.07,0.07,0.086,0.083,0.085,0.083,0.075,0.075,0.092,0.099,0.102,0.094,0.095,0.094,0.106,0.106,0.122,0.15,0.15,0.169,0.166,0.227,0.226,0.262,0.267,0.275,0.274,0.351,0.36,0.314,0.117,0.12,0.205,0.172,0.226,0.199,0.218,0.201,0.295,0.266,0.719,0.261,0.337,0.749,0.289,0.898,0.898,1.564,1.102,0.679,1.578,1.27,1.553,1.469,2.044,1.122,1.742,2.256,2.44,1.944,1.242,2.539,2.458,2.181,1.227,2.015,2.011,1.208,4.132,1.843,2.345,2.41,1.306,1.81,2.947,3.737,2.59,1.707,1.292,0.2,1.372,0.983,1.709,1.337,1.746,6.121,1.988,4.056,3.448,1.251,2.524,2.093,2.959,5.763,3.512,0.973,2.857,2.398,1.789,1.514,8.682,2.738,2.407,1.938,5.552,2.809,2.688,2.114,8.611,2.319,1.645,3.936,3.497,2.545,2.132,10.589,2.225,3.714,1.675,4.419,2.453,10.619,1.572,10.109,3.199,2.675,3.27,4.288,2.552,9.914,2.651,3.832,1.92,5.233,1.897,6.061,4.085,2.014,4.786,2.995,4.922,2.584,6.372,2.407,4.068,3.767,2.161,2.259,4.171,2.838,3.488,1.977,4.007,2.512,4.137,1.823,1.719,2.014,2.222,1.066,1.83,2.778,1.572,2.257,1.88,1.187,2.772,1.373,2.05,0.751,0.589,0.624,1.476,2.083,1.763,0.792,0.563,0.612,1.759,0.685,1.014,0.36,0.292,0.41,0.666,1.012,1.049,0.326,0.302,0.402,1.048,0.371,0.502,0.205,0.155,0.292,0.373,0.505,0.687,0.254,0.196,0.157,0.273,0.297,0.689,0.26,0.298,0.139,0.104,0.242,0.519,0.235,0.134,0.181,0.146,0.199,0.524,0.188,0.191,0.113,0.104,0.204,0.471,0.203,0.218,0.124,0.062,0.175,0.469,0.148,0.148,0.097,0.103,0.165,0.394,0.105,0.178,0.114,0.074,0.135,0.386,0.119,0.129,0.139,0.077,0.105,0.312,0.077,0.146,0.119,0.108,0.072,0.098,0.107,0.088,0.301,0.089,0.086,0.105,0.097,0.11,0.09,0.231,0.037,0.11,0.083,0.118,0.109,0.102,0.091,0.225,0.032,0.098,0.099,0.103,0.106,0.097,0.19,0.008,0.044,0.115,0.049,0.185,-0.0,0.064,0.117,0.071,0.217,0.088,0.148,0.053,0.231,0.159,0.01,0.216,0.215,0.396,0.35,0.218,0.353,0.346,0.777,0.577,0.215,0.795,0.578,0.286,1.737,1.591,1.629,0.873,1.733,0.984,0.965,0.978,1.738,3.307,3.204,1.691,1.806,3.721,3.665,1.799,3.698,1.456,1.472,3.787,1.715,1.003,3.546,1.647,0.991,3.443,0.357,0.753,1.283,0.303,1.26,0.729,1.501,0.684,0.24,0.782,0.244,1.666,0.187,0.67,0.543,0.27,0.668,0.23,0.124,0.16,0.164,0.258,0.2,0.067,0.473,0.262,0.349,0.198,0.195,0.108,0.196,0.196,0.2,0.09,0.056,0.093,0.042,0.201,0.176,0.177,0.269,0.133,0.039,-0.011,0.134,0.083,0.051,0.021,0.071,0.271,0.137,0.134,0.273,0.118,0.031,0.118,0.004,0.089,0.031,0.0,0.078,0.273,0.123,0.124,0.274,0.097,0.028,0.097,0.022,0.084,0.028,0.019,0.083,0.272,0.1,0.101,0.028,0.047,0.087,0.063,0.317,0.073,0.027,0.048,0.08,0.067,0.313,0.077,0.085,0.101,0.104,0.21,0.04,0.037,0.043,0.205,0.091,0.095,0.082,0.11,0.074,0.049,0.067,0.036,0.037,0.046,0.077,0.066,0.106,0.076,0.108,0.069,0.054,0.024,0.056,0.078,0.031,0.028,0.023,0.113,0.063,0.074,0.045,0.066,0.066,0.04,0.05,0.054,0.028,0.031,0.024,0.053,0.044,0.04,0.04,0.027,0.055,0.045,0.012,0.026,0.04,0.028,0.036,0.047,0.049,0.019,0.018,0.01,0.011,0.025,0.027,0.047,0.053,0.043,0.053,0.052,0.045,0.036,0.04,0.018,0.021,0.011,0.024,0.01,0.033,0.027,0.009,0.013,0.018,0.044,0.039,0.022,0.027,0.033,0.033,0.037,0.033,0.038,0.016,0.017,0.012,0.011,0.011,0.003,0.043,0.037,0.024,0.03,0.033,0.028,0.037,0.036,0.036,0.035,0.038,0.009,0.012,0.003,0.026,0.012,0.019,0.02,0.013,0.016,0.03,0.03,0.009,0.022,0.021,0.025,0.025,0.031,0.033,0.032,0.03,0.03,0.019,0.02,0.009,0.025,0.03,0.005,0.005,-0.0,0.021,0.02,0.03,0.029,0.033,0.033,0.005,0.006,-0.0,0.018,0.026,0.026,0.019,0.022,0.031,0.033,0.012,0.026,0.018,0.018,0.03,0.033,0.033,0.03,0.029,0.011,0.024,0.024,0.03,0.036,0.005,0.005,0.004,0.017,0.017,0.029,0.03,0.032,0.005,0.004,0.003,0.027,0.028,0.034,0.034,0.038,0.041,0.024,0.029,0.025,0.022,0.021,0.035,0.038,0.036,0.036,0.044,0.037,0.036,0.04,0.027,0.01,0.011,0.011,0.021,0.019,0.037,0.033,0.009,0.01,0.012,0.036,0.045,0.042,0.052,0.039,0.047,0.047,0.052,0.045,0.054,0.041,0.05,0.033,0.027,0.053,0.019,0.02,0.023,0.032,0.025,0.043,0.049,0.017,0.02,0.025,0.062,0.065,0.067,0.052,0.052,0.043,0.065,0.046,0.067,0.067,0.049,0.028,0.03,0.075,0.046,0.052,0.045,0.044,0.028,0.03,0.045,0.112,0.104,0.076,0.112,0.062,0.11,0.077,0.098,0.037,0.037,0.083,0.066,0.063,0.079,0.032,0.044,0.071,0.207,0.108,0.084,0.205,0.096,0.076,0.028,0.047,0.084,0.07,0.086,0.029,0.043,0.085,0.314,0.097,0.315,0.097,0.029,0.02,0.083,0.093,0.093,0.028,0.022,0.087,0.271,0.118,0.274,0.118,0.032,0.004,0.087,0.117,0.117,0.03,0.006,0.086,0.274,0.129,0.273,0.131,0.047,-0.009,0.093,0.129,0.128,0.046,-0.007,0.091,0.266,0.18,0.268,0.173,0.122,0.02,0.124,0.237,0.176,0.183,0.134,0.121,0.022,0.214,0.337,0.142,0.206,0.2,0.623,0.19,0.575,0.227,0.228,0.273,0.396,0.166,0.694,0.618,0.446,0.139,0.285,0.899,0.469,0.244,0.342,0.505,1.306,1.644,0.761,1.003,1.162,1.799,0.601,1.079,3.455,1.607,1.451,3.524,1.721,1.464,3.782,1.799,3.697,1.808,3.668,1.685,3.722,1.737,3.218,0.968,1.024,3.304,0.978,0.91,1.688,1.635,0.304,1.607,1.566,0.252,0.776,0.536,0.783,0.569,0.368,0.377,0.223,0.22,0.351,0.397,0.226,0.161,-0.002,0.079,0.225,0.152,0.034,0.071,0.057,0.219,0.114,0.092,0.117,0.096,-0.001,0.073,0.11,0.189,0.187,0.009,0.053,0.109,0.11,0.103,0.089,0.106,0.089,0.104,0.029,0.098,0.225,0.234,0.035,0.081,0.12,0.108,0.096,0.111,0.086,0.102,0.083,0.11,0.301,0.313,0.081,0.064,0.154,0.123,0.099,0.139,0.084,0.099,0.117,0.123,0.387,0.398,0.108,0.472,0.21,0.177,0.067,0.139,0.109,0.172,0.094,0.104,0.142,0.142,0.467,0.519,0.22,0.067,0.167,0.217,0.173,0.123,0.21,0.119,0.107,0.17,0.171,0.521,0.686,0.249,0.266,0.157,0.202,0.133,0.25,0.145,0.117,0.242,0.277,0.692,1.05,0.373,0.169,0.506,0.301,0.2,0.304,0.201,0.154,0.36,0.505,1.055,1.792,0.616,0.991,0.319,0.416,0.346,0.414,0.35,0.301,0.691,1.027,1.765,1.405,2.896,1.225,2.583,0.563,2.032,0.637,0.804,4.059,0.626,0.796,2.055,0.592,2.169,2.741,1.779,2.788,4.07,3.223,1.007,1.091,1.952,6.102,4.103,1.114,1.685,1.984,3.732,4.174,2.433,2.253,5.24,1.647,4.07,9.825,3.464,2.165,2.13,2.282,4.06,3.957,6.258,2.678,2.664,3.073,4.992,10.664,1.607,3.182,1.84,2.074,5.688,2.125,10.309,1.849,2.692,2.866,4.148,8.593,3.775,2.404,1.795,3.729,1.557,4.46,2.108,10.352,2.82,2.393,2.184,3.591,2.496,2.737,5.783,3.561,2.159,2.118,2.972,2.828,1.938,3.308,5.359,3.025,8.773,2.493,1.626,1.387,1.848,1.657,1.528,0.999,1.093,3.667,1.682,2.996,2.808,1.653,-0.283,1.394,1.796,1.824,1.222,4.008,2.567,1.269,6.172,1.928,2.226,1.118,2.355,2.36,2.033,1.548,1.933,1.986,1.706,2.382,2.103,2.352,4.227,1.777,0.978,1.219,1.649,1.825,0.986,1.734,0.806,1.702,0.953,2.479,1.111,0.279,0.773,0.273,0.178,0.767,0.947,0.232,1.097,0.312,0.201,0.219,0.114,0.23,0.216,0.29,0.179,0.273,0.355,0.314,0.117,0.357,0.226,0.266,0.276,0.266,0.15,0.17,0.226,0.166,0.105,0.093,0.123,0.149,0.11,0.076,0.102,0.094,0.098,0.095,0.092,0.07,0.083,0.085,0.082,0.076,0.085,0.073,0.077,0.079,0.077,0.07,0.078,0.074,0.074,0.074,0.075,0.073,0.075,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.074,0.04,0.081,0.073,0.141,0.071,0.073,0.071,0.074,0.071,0.074,0.075,0.075,0.097,0.036,0.064,0.06,0.047,0.071,0.061,0.072,0.061,0.074,0.072,0.065,0.06,0.059,0.055,0.054,0.059,0.051,0.081,0.06,0.061,0.065,0.06,0.053,0.061,0.144,0.066,0.066,0.063,0.068,0.037],
    [0.044,0.041,0.042,0.039,0.036,0.043,0.037,0.042,0.045,0.062,0.045,0.041,0.042,0.048,0.037,0.039,0.038,0.057,0.042,0.044,0.04,0.058,0.046,0.037,0.135,0.059,0.048,0.039,0.134,0.062,0.062,0.08,0.08,0.093,0.078,0.077,0.096,0.082,0.082,0.09,0.09,0.089,0.091,0.091,0.093,0.093,0.087,0.091,0.093,0.093,0.093,0.092,0.093,0.091,0.092,0.092,0.092,0.092,0.092,0.091,0.092,0.092,0.091,0.091,0.092,0.091,0.091,0.091,0.091,0.091,0.092,0.091,0.092,0.092,0.092,0.092,0.091,0.091,0.097,0.095,0.097,0.095,0.086,0.086,0.106,0.102,0.105,0.102,0.093,0.093,0.114,0.122,0.126,0.116,0.118,0.116,0.132,0.131,0.151,0.186,0.185,0.21,0.206,0.282,0.282,0.329,0.335,0.344,0.342,0.442,0.454,0.395,0.138,0.144,0.255,0.22,0.281,0.246,0.287,0.27,0.393,0.353,0.952,0.347,0.447,0.99,0.383,1.186,1.186,2.058,1.457,0.898,2.079,1.68,2.044,1.936,2.689,1.481,2.298,2.972,3.24,2.565,1.644,3.349,3.267,2.879,1.632,2.667,2.645,1.598,5.528,2.435,3.122,3.191,1.749,2.408,3.912,5.034,3.427,2.3,1.718,0.228,1.823,1.277,2.195,1.744,2.257,8.318,2.693,5.395,4.55,1.698,3.583,2.797,3.985,7.835,4.618,1.256,3.749,3.205,2.299,1.975,11.857,3.509,3.147,2.534,7.375,3.63,3.859,2.895,11.762,3.059,2.313,5.187,4.511,3.263,2.786,14.484,3.332,4.715,2.097,5.608,3.601,14.52,2.377,13.705,4.59,3.351,4.457,5.461,3.264,13.441,3.736,5.203,2.313,6.627,2.306,8.107,5.666,3.068,6.405,3.763,6.231,3.194,8.513,3.262,5.272,5.018,2.871,2.831,5.542,3.841,4.53,2.651,5.325,3.156,5.495,2.429,2.255,2.63,2.952,1.35,2.441,3.662,2.073,3.001,2.454,1.506,3.656,1.813,2.681,0.98,0.772,0.796,1.949,2.725,2.308,1.034,0.738,0.781,2.301,0.902,1.328,0.464,0.379,0.523,0.876,1.324,1.366,0.42,0.391,0.514,1.365,0.487,0.657,0.262,0.2,0.373,0.49,0.661,0.892,0.334,0.25,0.202,0.359,0.379,0.895,0.342,0.391,0.176,0.132,0.307,0.673,0.308,0.17,0.239,0.187,0.253,0.68,0.248,0.252,0.142,0.132,0.259,0.611,0.267,0.284,0.158,0.077,0.221,0.609,0.196,0.195,0.121,0.131,0.209,0.512,0.141,0.232,0.144,0.093,0.17,0.502,0.158,0.17,0.174,0.096,0.133,0.406,0.105,0.191,0.149,0.136,0.09,0.123,0.134,0.108,0.392,0.111,0.115,0.138,0.122,0.136,0.111,0.302,0.057,0.134,0.101,0.154,0.134,0.126,0.11,0.293,0.051,0.117,0.129,0.127,0.131,0.117,0.245,0.005,0.051,0.142,0.053,0.238,-0.009,0.076,0.144,0.082,0.256,0.167,0.194,0.106,0.273,0.209,0.064,0.307,0.235,0.497,0.562,0.316,0.47,0.489,1.076,0.895,0.259,1.104,0.892,0.344,2.342,2.161,2.267,1.126,2.393,1.266,1.272,1.294,2.209,4.329,4.2,2.151,2.245,4.78,4.718,2.238,4.716,1.78,1.8,4.824,2.176,1.229,4.457,2.091,1.214,4.329,0.446,0.943,1.612,0.38,1.584,0.913,1.875,0.854,0.297,0.976,0.302,2.079,0.235,0.839,0.675,0.338,0.835,0.285,0.155,0.198,0.203,0.32,0.249,0.083,0.588,0.325,0.433,0.246,0.241,0.134,0.244,0.243,0.249,0.112,0.07,0.116,0.053,0.25,0.218,0.219,0.333,0.165,0.049,-0.014,0.166,0.103,0.063,0.027,0.088,0.336,0.17,0.166,0.338,0.146,0.039,0.146,0.005,0.11,0.038,0.001,0.097,0.338,0.152,0.153,0.339,0.12,0.034,0.12,0.027,0.104,0.035,0.023,0.102,0.337,0.124,0.125,0.034,0.059,0.108,0.078,0.392,0.091,0.033,0.059,0.099,0.083,0.387,0.096,0.105,0.125,0.129,0.26,0.049,0.045,0.053,0.254,0.113,0.118,0.102,0.137,0.092,0.061,0.083,0.044,0.045,0.056,0.095,0.082,0.131,0.093,0.134,0.085,0.067,0.03,0.069,0.096,0.038,0.035,0.029,0.14,0.078,0.092,0.056,0.081,0.082,0.05,0.062,0.066,0.035,0.038,0.029,0.065,0.054,0.05,0.05,0.034,0.068,0.056,0.015,0.032,0.05,0.035,0.045,0.058,0.06,0.023,0.023,0.013,0.014,0.031,0.033,0.058,0.065,0.053,0.065,0.064,0.056,0.045,0.049,0.022,0.025,0.014,0.029,0.012,0.041,0.033,0.012,0.016,0.022,0.054,0.049,0.027,0.034,0.041,0.041,0.045,0.041,0.047,0.02,0.022,0.015,0.014,0.013,0.004,0.054,0.046,0.03,0.038,0.041,0.034,0.046,0.044,0.045,0.043,0.047,0.012,0.015,0.004,0.032,0.015,0.024,0.025,0.016,0.02,0.037,0.037,0.011,0.027,0.025,0.031,0.031,0.039,0.041,0.039,0.036,0.037,0.023,0.024,0.012,0.031,0.037,0.006,0.006,-0.0,0.026,0.025,0.037,0.036,0.041,0.041,0.006,0.007,-0.0,0.022,0.032,0.032,0.023,0.027,0.039,0.041,0.015,0.032,0.022,0.022,0.037,0.041,0.041,0.037,0.036,0.014,0.029,0.03,0.037,0.044,0.006,0.007,0.004,0.021,0.022,0.036,0.037,0.039,0.006,0.006,0.004,0.033,0.035,0.041,0.042,0.047,0.051,0.03,0.035,0.031,0.027,0.026,0.043,0.047,0.045,0.044,0.054,0.046,0.045,0.049,0.033,0.012,0.014,0.014,0.026,0.023,0.046,0.041,0.011,0.012,0.015,0.045,0.056,0.052,0.064,0.049,0.058,0.058,0.064,0.056,0.067,0.05,0.062,0.041,0.034,0.066,0.023,0.025,0.028,0.039,0.03,0.053,0.06,0.021,0.024,0.031,0.077,0.081,0.083,0.064,0.064,0.053,0.081,0.056,0.082,0.082,0.061,0.035,0.037,0.093,0.056,0.064,0.056,0.054,0.035,0.037,0.056,0.138,0.128,0.094,0.138,0.077,0.136,0.095,0.121,0.045,0.045,0.102,0.082,0.078,0.098,0.039,0.055,0.088,0.256,0.134,0.104,0.253,0.119,0.094,0.034,0.058,0.104,0.086,0.107,0.036,0.053,0.105,0.389,0.12,0.39,0.119,0.036,0.025,0.103,0.115,0.115,0.034,0.027,0.107,0.335,0.146,0.339,0.146,0.039,0.005,0.108,0.145,0.145,0.037,0.008,0.106,0.339,0.16,0.338,0.162,0.058,-0.011,0.115,0.159,0.159,0.057,-0.009,0.113,0.33,0.223,0.332,0.214,0.152,0.026,0.153,0.293,0.218,0.226,0.165,0.15,0.028,0.266,0.418,0.178,0.255,0.248,0.777,0.237,0.715,0.282,0.282,0.339,0.492,0.207,0.865,0.773,0.554,0.175,0.356,1.124,0.582,0.305,0.435,0.629,1.639,2.052,0.953,1.229,1.467,2.246,0.76,1.324,4.343,2.041,1.774,4.43,2.185,1.79,4.817,2.238,4.714,2.247,4.722,2.143,4.781,2.207,4.219,1.276,1.312,4.325,1.294,1.177,2.341,2.216,0.374,2.239,2.13,0.31,1.076,0.838,1.085,0.883,0.515,0.501,0.316,0.31,0.573,0.503,0.241,0.209,0.049,0.089,0.268,0.198,0.084,0.145,0.062,0.26,0.141,0.111,0.145,0.115,-0.01,0.084,0.134,0.242,0.242,0.004,0.062,0.135,0.134,0.128,0.109,0.131,0.11,0.125,0.045,0.126,0.294,0.305,0.054,0.098,0.157,0.135,0.12,0.138,0.106,0.129,0.112,0.145,0.392,0.408,0.11,0.08,0.201,0.154,0.126,0.175,0.105,0.125,0.155,0.163,0.503,0.517,0.145,0.612,0.276,0.232,0.085,0.175,0.137,0.217,0.118,0.133,0.188,0.187,0.607,0.674,0.289,0.084,0.221,0.283,0.219,0.156,0.266,0.15,0.136,0.225,0.226,0.676,0.891,0.328,0.35,0.202,0.256,0.169,0.318,0.184,0.149,0.32,0.364,0.899,1.367,0.491,0.218,0.662,0.383,0.256,0.387,0.257,0.199,0.474,0.661,1.373,2.344,0.813,1.298,0.414,0.532,0.446,0.529,0.451,0.39,0.91,1.344,2.309,1.855,3.815,1.623,3.443,0.737,2.668,0.812,1.043,5.399,0.799,1.038,2.688,0.777,2.884,3.615,2.374,3.783,5.437,4.227,1.344,1.382,2.546,8.168,5.659,1.412,2.208,2.589,4.971,5.542,3.299,2.97,6.985,2.053,5.303,13.341,4.94,3.274,2.831,2.862,5.262,5.376,8.356,3.768,3.307,3.84,6.33,14.571,2.444,4.353,2.231,2.532,7.222,3.167,13.98,2.842,3.455,3.603,5.282,11.745,4.975,3.174,2.517,4.735,1.942,5.67,2.872,14.169,4.035,3.126,2.85,4.634,3.198,3.509,7.863,4.676,2.888,2.823,4.001,3.717,2.524,4.373,7.127,3.908,11.977,3.548,2.088,1.811,2.393,2.128,1.993,1.296,1.406,4.938,2.234,3.98,3.713,2.231,-0.395,1.856,2.375,2.406,1.643,5.335,3.399,1.724,8.373,2.613,2.967,1.481,3.11,3.115,2.69,2.05,2.544,2.612,2.245,3.172,2.776,3.102,5.662,2.349,1.294,1.612,2.177,2.401,1.301,2.281,1.065,2.249,1.26,3.29,1.467,0.371,1.022,0.363,0.241,1.014,1.252,0.31,1.452,0.412,0.249,0.285,0.135,0.306,0.268,0.386,0.221,0.341,0.448,0.395,0.139,0.451,0.282,0.334,0.344,0.334,0.186,0.211,0.282,0.206,0.13,0.116,0.152,0.185,0.136,0.094,0.126,0.116,0.121,0.117,0.113,0.086,0.103,0.105,0.102,0.093,0.106,0.091,0.095,0.097,0.095,0.086,0.097,0.091,0.092,0.092,0.092,0.091,0.092,0.092,0.091,0.091,0.091,0.092,0.091,0.091,0.092,0.091,0.092,0.092,0.091,0.091,0.091,0.092,0.092,0.092,0.092,0.092,0.092,0.091,0.092,0.049,0.1,0.09,0.175,0.088,0.09,0.088,0.092,0.088,0.091,0.092,0.093,0.12,0.044,0.079,0.074,0.058,0.088,0.076,0.089,0.075,0.092,0.089,0.08,0.074,0.073,0.068,0.066,0.073,0.063,0.1,0.075,0.075,0.08,0.074,0.066,0.076,0.178,0.082,0.081,0.078,0.084,0.046],
    [0.051,0.048,0.049,0.046,0.042,0.051,0.043,0.049,0.053,0.073,0.053,0.048,0.049,0.057,0.043,0.046,0.045,0.067,0.05,0.052,0.048,0.069,0.054,0.044,0.159,0.069,0.057,0.046,0.158,0.073,0.073,0.095,0.094,0.11,0.091,0.09,0.113,0.096,0.096,0.106,0.106,0.105,0.107,0.107,0.109,0.11,0.103,0.107,0.11,0.109,0.109,0.109,0.11,0.107,0.109,0.108,0.108,0.109,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.109,0.108,0.108,0.109,0.107,0.107,0.114,0.112,0.114,0.112,0.102,0.102,0.125,0.12,0.124,0.12,0.11,0.11,0.134,0.144,0.148,0.137,0.139,0.137,0.155,0.155,0.179,0.219,0.219,0.248,0.244,0.335,0.334,0.392,0.399,0.408,0.407,0.529,0.543,0.471,0.157,0.165,0.302,0.269,0.332,0.291,0.359,0.342,0.491,0.44,1.184,0.434,0.558,1.232,0.479,1.475,1.475,2.549,1.814,1.117,2.577,2.093,2.531,2.401,3.327,1.84,2.852,3.684,4.049,3.184,2.047,4.155,4.086,3.575,2.04,3.319,3.273,1.986,6.952,3.025,3.903,3.969,2.2,3.011,4.878,6.373,4.259,2.904,2.147,0.245,2.276,1.563,2.656,2.139,2.746,10.606,3.425,6.733,5.639,2.161,4.756,3.512,5.033,9.995,5.703,1.527,4.623,4.019,2.782,2.422,15.178,4.232,3.866,3.119,9.204,4.41,5.186,3.787,15.062,3.811,3.038,6.422,5.474,3.938,3.422,18.561,4.608,5.63,2.465,6.7,4.914,18.6,3.357,17.421,6.142,3.947,5.722,6.543,3.924,17.089,4.92,6.63,2.627,7.89,2.625,10.181,7.35,4.294,8.057,4.474,7.415,3.708,10.678,4.147,6.431,6.276,3.594,3.336,6.915,4.875,5.542,3.353,6.645,3.728,6.855,3.039,2.781,3.229,3.682,1.608,3.056,4.535,2.572,3.746,3.014,1.799,4.529,2.25,3.297,1.201,0.95,0.956,2.418,3.352,2.839,1.269,0.911,0.937,2.83,1.115,1.633,0.563,0.463,0.629,1.084,1.628,1.672,0.509,0.477,0.618,1.67,0.602,0.808,0.314,0.242,0.447,0.605,0.813,1.089,0.412,0.301,0.245,0.443,0.454,1.092,0.423,0.481,0.21,0.159,0.368,0.822,0.379,0.203,0.297,0.226,0.302,0.83,0.307,0.311,0.169,0.158,0.31,0.746,0.33,0.348,0.188,0.09,0.264,0.744,0.243,0.242,0.143,0.157,0.249,0.626,0.177,0.285,0.172,0.111,0.202,0.614,0.196,0.211,0.206,0.113,0.16,0.496,0.134,0.235,0.176,0.163,0.106,0.145,0.157,0.126,0.481,0.13,0.145,0.171,0.145,0.16,0.13,0.371,0.078,0.154,0.115,0.19,0.157,0.148,0.125,0.36,0.071,0.133,0.158,0.147,0.153,0.133,0.297,0.007,0.062,0.165,0.058,0.288,-0.012,0.088,0.168,0.09,0.291,0.264,0.243,0.169,0.309,0.262,0.132,0.403,0.268,0.61,0.799,0.459,0.617,0.639,1.383,1.275,0.301,1.42,1.267,0.393,2.944,2.734,2.936,1.371,3.084,1.537,1.569,1.602,2.644,5.336,5.182,2.578,2.638,5.798,5.733,2.633,5.682,2.06,2.083,5.807,2.61,1.427,5.298,2.509,1.41,5.149,0.529,1.118,1.916,0.45,1.882,1.081,2.217,1.008,0.348,1.152,0.353,2.457,0.279,0.994,0.794,0.4,0.988,0.334,0.183,0.233,0.238,0.376,0.293,0.097,0.691,0.382,0.509,0.289,0.283,0.158,0.287,0.285,0.293,0.13,0.082,0.135,0.061,0.294,0.256,0.257,0.391,0.194,0.057,-0.015,0.194,0.121,0.074,0.032,0.103,0.394,0.199,0.195,0.397,0.171,0.045,0.172,0.006,0.128,0.045,0.001,0.113,0.396,0.178,0.18,0.397,0.141,0.04,0.141,0.032,0.122,0.04,0.027,0.119,0.394,0.146,0.147,0.04,0.068,0.127,0.091,0.459,0.107,0.039,0.069,0.117,0.096,0.454,0.112,0.123,0.147,0.151,0.304,0.058,0.053,0.062,0.297,0.133,0.138,0.119,0.16,0.108,0.071,0.097,0.052,0.053,0.066,0.112,0.096,0.153,0.109,0.157,0.099,0.078,0.035,0.081,0.113,0.045,0.041,0.033,0.164,0.092,0.108,0.066,0.095,0.096,0.058,0.073,0.078,0.04,0.045,0.034,0.077,0.064,0.058,0.058,0.04,0.08,0.065,0.017,0.037,0.058,0.04,0.053,0.068,0.071,0.027,0.027,0.015,0.016,0.036,0.038,0.068,0.076,0.062,0.077,0.075,0.066,0.052,0.058,0.026,0.03,0.016,0.034,0.014,0.048,0.039,0.013,0.018,0.026,0.063,0.057,0.032,0.039,0.048,0.048,0.053,0.048,0.055,0.023,0.025,0.018,0.016,0.016,0.005,0.063,0.054,0.035,0.044,0.048,0.04,0.054,0.052,0.053,0.05,0.055,0.014,0.018,0.005,0.037,0.018,0.028,0.029,0.018,0.023,0.044,0.044,0.013,0.032,0.03,0.036,0.036,0.045,0.048,0.046,0.043,0.043,0.027,0.028,0.014,0.036,0.043,0.008,0.008,-0.001,0.031,0.029,0.044,0.043,0.048,0.048,0.007,0.009,-0.001,0.025,0.037,0.037,0.027,0.031,0.045,0.048,0.017,0.038,0.026,0.026,0.044,0.048,0.048,0.043,0.043,0.016,0.034,0.035,0.043,0.052,0.008,0.008,0.005,0.025,0.026,0.043,0.043,0.046,0.007,0.007,0.005,0.039,0.04,0.048,0.049,0.055,0.06,0.034,0.041,0.036,0.032,0.031,0.05,0.055,0.053,0.052,0.063,0.054,0.053,0.057,0.039,0.014,0.016,0.016,0.03,0.028,0.054,0.048,0.013,0.014,0.017,0.052,0.066,0.061,0.075,0.057,0.068,0.067,0.075,0.066,0.078,0.059,0.073,0.049,0.04,0.077,0.027,0.029,0.033,0.046,0.036,0.062,0.07,0.025,0.029,0.036,0.09,0.094,0.097,0.075,0.075,0.063,0.095,0.066,0.096,0.096,0.071,0.041,0.043,0.109,0.065,0.075,0.066,0.064,0.041,0.043,0.065,0.162,0.15,0.11,0.162,0.09,0.159,0.111,0.142,0.053,0.053,0.12,0.095,0.092,0.115,0.045,0.064,0.102,0.3,0.157,0.122,0.296,0.139,0.111,0.04,0.067,0.122,0.102,0.125,0.042,0.061,0.123,0.455,0.141,0.456,0.14,0.042,0.029,0.12,0.135,0.136,0.04,0.031,0.125,0.393,0.172,0.397,0.171,0.045,0.006,0.126,0.17,0.17,0.043,0.009,0.124,0.398,0.188,0.396,0.19,0.068,-0.013,0.135,0.187,0.186,0.067,-0.01,0.132,0.387,0.263,0.389,0.252,0.178,0.031,0.179,0.345,0.257,0.266,0.193,0.176,0.033,0.312,0.492,0.21,0.3,0.292,0.917,0.278,0.842,0.331,0.33,0.399,0.579,0.245,1.021,0.915,0.652,0.209,0.421,1.329,0.685,0.36,0.522,0.74,1.945,2.425,1.13,1.427,1.751,2.654,0.909,1.54,5.163,2.45,2.053,5.267,2.622,2.072,5.798,2.633,5.68,2.64,5.739,2.569,5.799,2.642,5.207,1.573,1.586,5.331,1.602,1.435,3.028,2.798,0.442,2.905,2.697,0.368,1.383,1.205,1.394,1.261,0.668,0.655,0.453,0.406,0.821,0.62,0.267,0.26,0.115,0.096,0.306,0.247,0.145,0.241,0.066,0.296,0.166,0.127,0.169,0.131,-0.016,0.095,0.155,0.293,0.294,0.004,0.072,0.158,0.154,0.15,0.127,0.152,0.128,0.142,0.063,0.154,0.362,0.374,0.074,0.111,0.194,0.158,0.142,0.163,0.124,0.153,0.141,0.18,0.48,0.499,0.14,0.094,0.247,0.182,0.15,0.207,0.124,0.15,0.193,0.202,0.614,0.632,0.182,0.747,0.341,0.285,0.101,0.208,0.164,0.259,0.139,0.159,0.233,0.232,0.741,0.822,0.356,0.099,0.275,0.347,0.262,0.187,0.318,0.178,0.162,0.279,0.28,0.825,1.088,0.405,0.432,0.244,0.306,0.202,0.381,0.22,0.179,0.395,0.448,1.097,1.673,0.607,0.264,0.815,0.46,0.307,0.465,0.309,0.241,0.585,0.813,1.68,2.882,1.007,1.597,0.505,0.639,0.542,0.636,0.547,0.477,1.125,1.653,2.839,2.3,4.722,2.019,4.309,0.908,3.29,0.975,1.273,6.743,0.959,1.273,3.304,0.959,3.6,4.48,2.975,4.814,6.818,5.211,1.684,1.647,3.122,10.263,7.308,1.686,2.72,3.177,6.217,6.912,4.194,3.691,8.752,2.406,6.502,16.98,6.576,4.559,3.548,3.375,6.418,6.853,10.476,4.957,3.856,4.533,7.547,18.656,3.453,5.608,2.532,2.918,8.623,4.379,17.773,4.012,4.166,4.259,6.327,15.047,6.159,3.957,3.298,5.654,2.272,6.783,3.746,18.169,5.403,3.838,3.495,5.625,3.857,4.234,10.032,5.766,3.625,3.538,5.05,4.591,3.095,5.43,8.905,4.745,15.327,4.718,2.526,2.224,2.916,2.575,2.445,1.582,1.705,6.251,2.792,4.968,4.611,2.823,-0.514,2.319,2.953,2.983,2.071,6.664,4.228,2.195,10.661,3.325,3.722,1.847,3.864,3.866,3.346,2.551,3.149,3.233,2.779,3.968,3.446,3.847,7.127,2.918,1.612,2.007,2.706,2.973,1.615,2.823,1.324,2.796,1.568,4.108,1.824,0.464,1.27,0.454,0.305,1.26,1.557,0.39,1.808,0.515,0.294,0.353,0.154,0.384,0.316,0.482,0.26,0.405,0.536,0.471,0.158,0.539,0.335,0.397,0.409,0.397,0.22,0.249,0.335,0.244,0.153,0.136,0.18,0.218,0.16,0.11,0.148,0.137,0.143,0.138,0.134,0.102,0.121,0.124,0.12,0.11,0.124,0.107,0.112,0.115,0.112,0.102,0.114,0.108,0.108,0.108,0.109,0.107,0.109,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.108,0.058,0.118,0.106,0.206,0.103,0.106,0.104,0.108,0.103,0.108,0.109,0.109,0.142,0.052,0.093,0.087,0.069,0.103,0.089,0.105,0.089,0.108,0.105,0.094,0.088,0.086,0.08,0.078,0.086,0.074,0.117,0.088,0.089,0.095,0.087,0.077,0.089,0.21,0.097,0.096,0.092,0.099,0.055],
    [0.059,0.055,0.056,0.053,0.048,0.059,0.05,0.057,0.061,0.084,0.061,0.055,0.056,0.065,0.05,0.053,0.052,0.077,0.057,0.06,0.055,0.079,0.062,0.05,0.183,0.08,0.065,0.053,0.182,0.083,0.084,0.109,0.108,0.126,0.105,0.104,0.13,0.11,0.111,0.122,0.122,0.121,0.123,0.123,0.126,0.126,0.118,0.123,0.126,0.125,0.125,0.125,0.126,0.123,0.125,0.124,0.124,0.125,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.125,0.124,0.124,0.125,0.123,0.123,0.131,0.129,0.131,0.128,0.117,0.117,0.143,0.138,0.142,0.138,0.126,0.126,0.154,0.165,0.17,0.157,0.159,0.157,0.178,0.178,0.205,0.252,0.252,0.286,0.281,0.386,0.386,0.453,0.462,0.47,0.469,0.614,0.631,0.545,0.176,0.186,0.347,0.321,0.381,0.334,0.433,0.415,0.591,0.529,1.419,0.523,0.67,1.475,0.576,1.766,1.767,3.04,2.176,1.34,3.078,2.513,3.019,2.868,3.964,2.203,3.409,4.397,4.873,3.804,2.456,4.964,4.923,4.273,2.452,3.974,3.901,2.377,8.413,3.616,4.694,4.749,2.658,3.624,5.851,7.762,5.09,3.523,2.582,0.252,2.733,1.842,3.097,2.527,3.219,12.997,4.188,8.078,6.724,2.639,6.049,4.246,6.106,12.255,6.771,1.79,5.486,4.845,3.245,2.861,18.657,4.918,4.572,3.698,11.053,5.155,6.678,4.82,18.523,4.592,3.824,7.649,6.394,4.578,4.045,22.828,6.053,6.469,2.785,7.714,6.394,22.869,4.511,21.268,7.856,4.472,7.082,7.547,4.54,20.868,6.207,8.123,2.888,9.038,2.861,12.291,9.142,5.69,9.754,5.162,8.491,4.136,12.877,5.063,7.559,7.547,4.342,3.783,8.298,5.944,6.538,4.092,7.975,4.24,8.225,3.657,3.303,3.817,4.415,1.844,3.679,5.403,3.072,4.495,3.564,2.07,5.399,2.685,3.9,1.417,1.127,1.105,2.885,3.966,3.36,1.499,1.081,1.083,3.35,1.325,1.932,0.657,0.545,0.729,1.289,1.926,1.969,0.595,0.561,0.715,1.967,0.714,0.956,0.364,0.283,0.517,0.717,0.962,1.279,0.489,0.348,0.286,0.525,0.525,1.284,0.502,0.57,0.241,0.183,0.425,0.965,0.45,0.233,0.354,0.263,0.348,0.974,0.365,0.37,0.193,0.182,0.358,0.876,0.392,0.41,0.217,0.102,0.304,0.874,0.289,0.288,0.163,0.181,0.286,0.736,0.213,0.337,0.198,0.127,0.231,0.722,0.235,0.251,0.236,0.128,0.184,0.585,0.163,0.278,0.2,0.187,0.122,0.165,0.178,0.142,0.567,0.147,0.175,0.204,0.166,0.181,0.145,0.438,0.101,0.172,0.127,0.225,0.177,0.167,0.137,0.425,0.094,0.146,0.188,0.166,0.172,0.146,0.349,0.021,0.076,0.187,0.062,0.338,0.003,0.104,0.189,0.098,0.323,0.375,0.296,0.24,0.343,0.319,0.211,0.506,0.321,0.745,1.055,0.637,0.802,0.794,1.693,1.711,0.351,1.74,1.697,0.434,3.545,3.308,3.638,1.61,3.806,1.803,1.856,1.902,3.051,6.339,6.162,2.978,2.995,6.791,6.725,2.992,6.614,2.306,2.333,6.752,3.025,1.603,6.088,2.909,1.584,5.919,0.605,1.281,2.202,0.516,2.163,1.238,2.534,1.151,0.393,1.315,0.4,2.807,0.321,1.139,0.903,0.459,1.13,0.379,0.209,0.266,0.268,0.427,0.334,0.11,0.786,0.435,0.58,0.328,0.322,0.179,0.327,0.324,0.335,0.147,0.095,0.153,0.069,0.333,0.291,0.292,0.443,0.22,0.065,-0.017,0.221,0.136,0.084,0.037,0.116,0.447,0.227,0.221,0.449,0.195,0.05,0.195,0.006,0.144,0.05,0.001,0.127,0.449,0.203,0.204,0.449,0.16,0.044,0.16,0.036,0.137,0.045,0.03,0.134,0.447,0.166,0.167,0.045,0.077,0.145,0.102,0.519,0.121,0.043,0.078,0.133,0.108,0.513,0.128,0.14,0.166,0.171,0.344,0.065,0.06,0.069,0.336,0.15,0.157,0.135,0.18,0.122,0.081,0.109,0.058,0.06,0.073,0.127,0.109,0.173,0.124,0.178,0.112,0.089,0.039,0.092,0.128,0.05,0.047,0.037,0.185,0.105,0.122,0.075,0.108,0.109,0.065,0.082,0.088,0.046,0.051,0.038,0.087,0.073,0.065,0.066,0.045,0.09,0.074,0.019,0.042,0.066,0.046,0.059,0.077,0.08,0.03,0.031,0.016,0.018,0.04,0.043,0.077,0.087,0.071,0.087,0.085,0.075,0.059,0.065,0.03,0.034,0.018,0.038,0.015,0.055,0.045,0.015,0.02,0.029,0.071,0.065,0.036,0.044,0.054,0.055,0.06,0.055,0.062,0.026,0.028,0.02,0.018,0.019,0.005,0.071,0.061,0.039,0.05,0.055,0.046,0.061,0.059,0.059,0.057,0.062,0.016,0.021,0.005,0.042,0.02,0.031,0.032,0.02,0.026,0.049,0.049,0.015,0.037,0.035,0.041,0.041,0.051,0.054,0.052,0.049,0.05,0.031,0.032,0.015,0.041,0.049,0.01,0.009,-0.001,0.036,0.034,0.05,0.049,0.054,0.054,0.009,0.011,-0.001,0.029,0.042,0.042,0.03,0.035,0.051,0.054,0.019,0.043,0.03,0.03,0.049,0.054,0.054,0.05,0.049,0.018,0.038,0.04,0.049,0.058,0.009,0.01,0.005,0.03,0.03,0.049,0.049,0.052,0.009,0.009,0.005,0.043,0.046,0.055,0.055,0.062,0.067,0.039,0.047,0.04,0.037,0.035,0.057,0.062,0.06,0.059,0.071,0.061,0.06,0.065,0.043,0.016,0.019,0.017,0.035,0.032,0.061,0.054,0.014,0.017,0.018,0.059,0.074,0.07,0.085,0.064,0.076,0.076,0.085,0.075,0.088,0.066,0.082,0.055,0.046,0.087,0.031,0.033,0.036,0.052,0.041,0.071,0.08,0.028,0.033,0.04,0.102,0.107,0.109,0.085,0.086,0.072,0.107,0.075,0.109,0.108,0.08,0.046,0.049,0.124,0.073,0.086,0.075,0.072,0.046,0.049,0.073,0.183,0.169,0.125,0.183,0.102,0.18,0.126,0.162,0.06,0.06,0.136,0.107,0.104,0.13,0.051,0.072,0.115,0.339,0.177,0.139,0.335,0.158,0.126,0.045,0.076,0.137,0.116,0.143,0.047,0.069,0.138,0.515,0.161,0.516,0.16,0.046,0.032,0.135,0.153,0.154,0.045,0.035,0.141,0.445,0.195,0.449,0.194,0.051,0.006,0.142,0.193,0.194,0.048,0.009,0.139,0.451,0.213,0.449,0.216,0.076,-0.014,0.152,0.212,0.212,0.075,-0.011,0.149,0.439,0.299,0.441,0.286,0.201,0.036,0.202,0.391,0.292,0.303,0.218,0.2,0.039,0.354,0.561,0.241,0.341,0.333,1.046,0.316,0.959,0.376,0.374,0.455,0.659,0.28,1.165,1.049,0.741,0.24,0.482,1.52,0.779,0.412,0.606,0.843,2.232,2.771,1.295,1.602,2.019,3.032,1.05,1.732,5.934,2.842,2.3,6.053,3.041,2.32,6.741,2.992,6.612,2.998,6.733,2.968,6.792,3.049,6.192,1.86,1.852,6.335,1.901,1.687,3.747,3.38,0.513,3.603,3.267,0.432,1.695,1.629,1.707,1.695,0.826,0.843,0.627,0.507,1.09,0.756,0.308,0.315,0.193,0.102,0.342,0.301,0.215,0.352,0.07,0.329,0.188,0.14,0.19,0.144,-0.011,0.107,0.175,0.342,0.346,0.014,0.086,0.178,0.172,0.17,0.142,0.171,0.144,0.155,0.084,0.181,0.428,0.441,0.097,0.123,0.229,0.18,0.161,0.184,0.14,0.175,0.17,0.213,0.566,0.588,0.17,0.107,0.293,0.207,0.172,0.237,0.141,0.172,0.23,0.24,0.723,0.743,0.219,0.878,0.405,0.337,0.115,0.239,0.188,0.298,0.158,0.183,0.278,0.277,0.87,0.965,0.423,0.113,0.328,0.41,0.301,0.215,0.367,0.203,0.187,0.333,0.334,0.969,1.278,0.481,0.513,0.284,0.353,0.233,0.44,0.253,0.207,0.47,0.531,1.289,1.97,0.72,0.308,0.964,0.532,0.356,0.538,0.357,0.281,0.695,0.961,1.979,3.409,1.199,1.891,0.595,0.741,0.632,0.737,0.639,0.561,1.339,1.956,3.359,2.743,5.623,2.415,5.183,1.076,3.903,1.127,1.495,8.101,1.108,1.503,3.909,1.138,4.321,5.341,3.583,5.883,8.22,6.182,2.03,1.892,3.685,12.396,9.051,1.938,3.226,3.754,7.477,8.291,5.123,4.427,10.554,2.714,7.679,20.753,8.374,6.018,4.289,3.831,7.543,8.398,12.63,6.247,4.323,5.183,8.659,22.928,4.634,6.964,2.748,3.258,9.907,5.764,21.7,5.356,4.834,4.845,7.296,18.511,7.336,4.77,4.143,6.497,2.551,7.821,4.764,22.362,6.934,4.535,4.125,6.573,4.482,4.921,12.301,6.837,4.374,4.269,6.122,5.456,3.657,6.483,10.706,5.543,18.835,6.01,2.945,2.629,3.423,3.003,2.887,1.86,1.993,7.613,3.358,5.964,5.508,3.43,-0.638,2.788,3.533,3.56,2.509,8.0,5.058,2.682,13.047,4.068,4.499,2.217,4.623,4.62,4.005,3.055,3.754,3.854,3.314,4.774,4.118,4.594,8.632,3.49,1.936,2.407,3.24,3.546,1.932,3.365,1.585,3.346,1.879,4.941,2.184,0.558,1.521,0.546,0.372,1.51,1.867,0.472,2.171,0.62,0.338,0.424,0.172,0.464,0.362,0.58,0.298,0.468,0.622,0.546,0.177,0.626,0.387,0.46,0.471,0.46,0.253,0.287,0.386,0.281,0.176,0.157,0.206,0.251,0.184,0.127,0.17,0.157,0.164,0.158,0.153,0.117,0.139,0.142,0.138,0.126,0.143,0.123,0.129,0.131,0.129,0.117,0.131,0.124,0.124,0.124,0.125,0.122,0.125,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.124,0.125,0.124,0.124,0.124,0.124,0.124,0.124,0.067,0.135,0.122,0.237,0.119,0.122,0.119,0.124,0.119,0.123,0.125,0.125,0.163,0.06,0.107,0.1,0.079,0.119,0.102,0.121,0.102,0.124,0.121,0.108,0.101,0.099,0.091,0.09,0.099,0.085,0.135,0.101,0.102,0.109,0.1,0.089,0.103,0.241,0.111,0.11,0.105,0.114,0.063],
    [0.067,0.063,0.064,0.06,0.055,0.067,0.056,0.064,0.069,0.095,0.069,0.063,0.064,0.074,0.056,0.06,0.058,0.087,0.065,0.068,0.062,0.089,0.07,0.057,0.207,0.09,0.073,0.06,0.206,0.094,0.095,0.123,0.122,0.143,0.119,0.117,0.147,0.125,0.125,0.138,0.138,0.136,0.139,0.139,0.142,0.142,0.134,0.139,0.142,0.142,0.142,0.142,0.143,0.139,0.141,0.14,0.141,0.141,0.141,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.141,0.14,0.14,0.141,0.139,0.139,0.148,0.145,0.149,0.145,0.132,0.132,0.162,0.156,0.161,0.156,0.142,0.143,0.174,0.187,0.193,0.178,0.18,0.178,0.202,0.201,0.232,0.285,0.285,0.324,0.319,0.438,0.437,0.514,0.524,0.532,0.532,0.699,0.718,0.62,0.195,0.207,0.394,0.376,0.43,0.378,0.51,0.491,0.692,0.622,1.658,0.613,0.784,1.723,0.677,2.064,2.064,3.536,2.547,1.568,3.586,2.944,3.511,3.341,4.606,2.571,3.973,5.117,5.719,4.431,2.871,5.781,5.784,4.978,2.873,4.637,4.532,2.773,9.922,4.214,5.5,5.534,3.127,4.251,6.836,9.212,5.926,4.159,3.024,0.25,3.197,2.118,3.524,2.909,3.68,15.505,4.989,9.435,7.808,3.134,7.47,5.006,7.208,14.628,7.828,2.048,6.343,5.685,3.692,3.293,22.31,5.572,5.267,4.276,12.94,5.871,8.347,6.018,22.161,5.419,4.678,8.878,7.28,5.189,4.658,27.3,7.672,7.24,3.065,8.669,8.046,27.341,5.839,25.26,9.739,4.934,8.553,8.484,5.117,24.794,7.6,9.69,3.129,10.083,3.021,14.447,11.045,7.259,11.508,5.863,9.468,4.488,15.121,6.016,8.668,8.84,5.122,4.179,9.698,7.052,7.529,4.88,9.323,4.699,9.611,4.284,3.822,4.399,5.156,2.063,4.313,6.271,3.577,5.252,4.11,2.321,6.269,3.121,4.495,1.629,1.302,1.246,3.352,4.573,3.875,1.724,1.251,1.22,3.862,1.535,2.227,0.748,0.624,0.823,1.493,2.219,2.26,0.677,0.642,0.807,2.256,0.826,1.102,0.411,0.323,0.583,0.829,1.108,1.465,0.566,0.394,0.325,0.607,0.592,1.47,0.58,0.657,0.27,0.207,0.478,1.104,0.519,0.262,0.411,0.298,0.391,1.115,0.423,0.428,0.215,0.204,0.402,1.003,0.454,0.47,0.244,0.112,0.34,1.0,0.336,0.334,0.181,0.204,0.321,0.844,0.25,0.387,0.222,0.142,0.258,0.828,0.273,0.291,0.263,0.142,0.207,0.671,0.193,0.321,0.222,0.21,0.135,0.183,0.197,0.155,0.651,0.162,0.205,0.237,0.186,0.2,0.159,0.504,0.125,0.187,0.137,0.259,0.196,0.185,0.147,0.49,0.119,0.157,0.217,0.183,0.188,0.158,0.4,0.047,0.094,0.206,0.068,0.387,0.031,0.124,0.208,0.107,0.356,0.499,0.356,0.318,0.374,0.382,0.3,0.614,0.393,0.907,1.329,0.844,1.024,0.955,2.007,2.199,0.421,2.065,2.179,0.471,4.145,3.884,4.375,1.848,4.563,2.068,2.136,2.194,3.436,7.349,7.149,3.357,3.324,7.773,7.708,3.324,7.524,2.525,2.556,7.673,3.428,1.762,6.84,3.297,1.74,6.653,0.678,1.436,2.475,0.579,2.429,1.387,2.834,1.285,0.434,1.468,0.443,3.137,0.361,1.276,1.005,0.514,1.265,0.42,0.234,0.297,0.296,0.474,0.372,0.121,0.875,0.485,0.647,0.364,0.358,0.198,0.364,0.361,0.374,0.162,0.107,0.168,0.075,0.37,0.324,0.325,0.492,0.245,0.071,-0.017,0.246,0.149,0.093,0.043,0.127,0.495,0.252,0.246,0.498,0.217,0.055,0.218,0.006,0.158,0.054,0.002,0.139,0.497,0.226,0.227,0.498,0.178,0.048,0.179,0.039,0.15,0.049,0.032,0.147,0.495,0.185,0.186,0.049,0.085,0.161,0.112,0.575,0.135,0.047,0.086,0.148,0.119,0.569,0.143,0.155,0.185,0.191,0.38,0.072,0.066,0.075,0.371,0.167,0.175,0.15,0.199,0.136,0.089,0.12,0.064,0.066,0.08,0.141,0.121,0.191,0.138,0.197,0.123,0.098,0.043,0.102,0.142,0.056,0.052,0.04,0.206,0.117,0.136,0.083,0.12,0.121,0.072,0.091,0.097,0.05,0.056,0.041,0.097,0.082,0.071,0.073,0.049,0.099,0.082,0.021,0.046,0.073,0.05,0.066,0.086,0.089,0.034,0.035,0.017,0.02,0.044,0.048,0.086,0.097,0.08,0.097,0.095,0.083,0.065,0.072,0.033,0.038,0.019,0.042,0.017,0.062,0.05,0.016,0.022,0.032,0.079,0.072,0.039,0.049,0.06,0.061,0.067,0.062,0.069,0.028,0.031,0.021,0.021,0.022,0.005,0.079,0.068,0.043,0.055,0.061,0.052,0.068,0.066,0.066,0.064,0.069,0.018,0.024,0.005,0.046,0.021,0.034,0.035,0.022,0.029,0.054,0.055,0.016,0.042,0.04,0.045,0.045,0.057,0.06,0.058,0.055,0.055,0.034,0.035,0.016,0.045,0.054,0.012,0.012,-0.002,0.041,0.039,0.056,0.055,0.06,0.06,0.012,0.013,-0.002,0.031,0.046,0.046,0.033,0.038,0.057,0.06,0.021,0.047,0.035,0.035,0.055,0.06,0.06,0.056,0.055,0.02,0.042,0.044,0.054,0.065,0.012,0.013,0.006,0.034,0.034,0.055,0.055,0.058,0.011,0.011,0.005,0.048,0.05,0.06,0.061,0.069,0.074,0.042,0.051,0.044,0.042,0.04,0.064,0.069,0.067,0.066,0.079,0.068,0.066,0.071,0.048,0.018,0.022,0.018,0.04,0.037,0.069,0.061,0.016,0.02,0.02,0.066,0.083,0.077,0.094,0.07,0.084,0.085,0.094,0.083,0.097,0.072,0.091,0.062,0.052,0.097,0.034,0.037,0.039,0.059,0.047,0.079,0.089,0.031,0.036,0.043,0.113,0.118,0.12,0.093,0.095,0.08,0.119,0.084,0.121,0.119,0.088,0.05,0.054,0.138,0.08,0.095,0.084,0.081,0.051,0.055,0.08,0.203,0.187,0.138,0.203,0.114,0.198,0.14,0.18,0.066,0.066,0.151,0.117,0.116,0.145,0.056,0.08,0.126,0.375,0.197,0.155,0.37,0.175,0.141,0.049,0.083,0.15,0.129,0.159,0.051,0.076,0.151,0.57,0.179,0.572,0.178,0.05,0.035,0.148,0.171,0.172,0.048,0.038,0.154,0.493,0.217,0.498,0.216,0.055,0.006,0.156,0.215,0.216,0.052,0.009,0.153,0.5,0.237,0.498,0.24,0.084,-0.016,0.166,0.236,0.236,0.082,-0.012,0.163,0.486,0.333,0.489,0.319,0.223,0.041,0.222,0.434,0.325,0.337,0.241,0.221,0.045,0.394,0.625,0.27,0.378,0.372,1.168,0.35,1.069,0.417,0.414,0.507,0.735,0.313,1.301,1.175,0.824,0.27,0.538,1.701,0.866,0.46,0.689,0.939,2.505,3.096,1.452,1.76,2.277,3.388,1.187,1.906,6.669,3.222,2.519,6.802,3.447,2.541,7.662,3.323,7.521,3.327,7.718,3.346,7.774,3.434,7.184,2.139,2.113,7.344,2.194,1.938,4.502,3.963,0.598,4.337,3.839,0.512,2.01,2.108,2.024,2.184,0.988,1.068,0.831,0.614,1.378,0.916,0.366,0.375,0.281,0.107,0.375,0.36,0.293,0.477,0.074,0.362,0.208,0.15,0.21,0.155,0.01,0.123,0.192,0.391,0.397,0.036,0.103,0.197,0.187,0.187,0.156,0.188,0.157,0.167,0.106,0.208,0.493,0.507,0.122,0.132,0.265,0.199,0.179,0.204,0.154,0.196,0.2,0.247,0.65,0.676,0.201,0.12,0.337,0.23,0.193,0.264,0.156,0.194,0.268,0.279,0.829,0.851,0.257,1.005,0.468,0.388,0.129,0.267,0.211,0.334,0.176,0.206,0.323,0.321,0.996,1.104,0.489,0.126,0.382,0.471,0.337,0.241,0.412,0.227,0.21,0.386,0.387,1.109,1.463,0.556,0.593,0.323,0.396,0.261,0.496,0.283,0.233,0.544,0.614,1.476,2.261,0.833,0.35,1.111,0.6,0.402,0.606,0.403,0.32,0.804,1.107,2.271,3.93,1.391,2.182,0.682,0.836,0.72,0.833,0.727,0.642,1.551,2.254,3.872,3.187,6.523,2.814,6.071,1.243,4.51,1.271,1.711,9.476,1.249,1.728,4.505,1.317,5.05,6.203,4.203,6.994,9.649,7.146,2.384,2.118,4.24,14.577,10.895,2.171,3.729,4.324,8.757,9.685,6.088,5.187,12.404,2.984,8.847,24.674,10.341,7.653,5.063,4.236,8.651,10.018,14.827,7.642,4.717,5.826,9.676,27.401,5.989,8.436,2.885,3.578,11.088,7.325,25.776,6.877,5.463,5.368,8.199,22.152,8.515,5.63,5.057,7.273,2.785,8.8,5.948,26.761,8.639,5.22,4.741,7.485,5.079,5.578,14.684,7.895,5.137,5.022,7.223,6.317,4.212,7.539,12.548,6.309,22.516,7.432,3.349,3.029,3.918,3.416,3.324,2.134,2.273,9.034,3.938,6.975,6.408,4.055,-0.767,3.265,4.118,4.141,2.958,9.35,5.895,3.186,15.545,4.85,5.302,2.595,5.391,5.381,4.672,3.566,4.364,4.48,3.852,5.595,4.798,5.349,10.189,4.068,2.27,2.817,3.783,4.123,2.253,3.912,1.85,3.905,2.197,5.795,2.55,0.655,1.776,0.641,0.44,1.763,2.183,0.557,2.542,0.729,0.382,0.497,0.191,0.548,0.408,0.68,0.337,0.53,0.708,0.62,0.196,0.713,0.439,0.522,0.533,0.522,0.287,0.325,0.437,0.318,0.199,0.178,0.233,0.284,0.208,0.143,0.193,0.178,0.186,0.179,0.173,0.132,0.157,0.161,0.156,0.143,0.162,0.139,0.146,0.149,0.146,0.132,0.149,0.14,0.141,0.141,0.141,0.139,0.141,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.14,0.141,0.14,0.14,0.14,0.14,0.14,0.141,0.141,0.141,0.141,0.14,0.14,0.14,0.076,0.153,0.138,0.268,0.134,0.138,0.135,0.141,0.134,0.14,0.141,0.142,0.184,0.067,0.121,0.113,0.089,0.134,0.116,0.137,0.116,0.141,0.137,0.122,0.114,0.112,0.103,0.102,0.112,0.096,0.153,0.114,0.115,0.123,0.113,0.101,0.116,0.273,0.126,0.124,0.119,0.129,0.071],
    [0.075,0.07,0.071,0.067,0.061,0.075,0.063,0.072,0.077,0.107,0.077,0.07,0.072,0.083,0.063,0.067,0.065,0.098,0.072,0.076,0.069,0.1,0.078,0.064,0.232,0.101,0.082,0.067,0.231,0.106,0.106,0.138,0.137,0.16,0.133,0.132,0.165,0.14,0.14,0.155,0.155,0.153,0.156,0.156,0.159,0.159,0.15,0.156,0.16,0.159,0.159,0.159,0.16,0.156,0.158,0.157,0.158,0.158,0.158,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.158,0.157,0.157,0.158,0.156,0.156,0.166,0.163,0.167,0.163,0.148,0.148,0.181,0.175,0.18,0.175,0.16,0.16,0.195,0.209,0.216,0.199,0.202,0.199,0.226,0.225,0.26,0.32,0.32,0.363,0.357,0.491,0.491,0.577,0.588,0.596,0.596,0.785,0.807,0.696,0.215,0.229,0.442,0.435,0.48,0.425,0.59,0.57,0.797,0.718,1.903,0.707,0.901,1.977,0.781,2.37,2.369,4.04,2.93,1.803,4.105,3.391,4.012,3.823,5.256,2.949,4.549,5.849,6.594,5.07,3.298,6.613,6.678,5.695,3.304,5.313,5.172,3.178,11.491,4.821,6.325,6.33,3.609,4.897,7.84,10.734,6.77,4.814,3.476,0.24,3.67,2.391,3.94,3.288,4.132,18.146,5.835,10.813,8.898,3.649,9.032,5.798,8.346,17.132,8.88,2.303,7.198,6.544,4.128,3.723,26.158,6.2,5.958,4.856,14.882,6.562,10.203,7.396,25.996,6.31,5.607,10.116,8.138,5.776,5.262,31.996,9.471,7.951,3.315,9.584,9.878,32.035,7.35,29.415,11.799,5.34,10.154,9.36,5.663,28.886,9.106,11.341,3.39,11.036,3.109,16.661,13.068,9.006,13.333,6.615,10.356,4.774,17.421,7.009,9.771,10.159,5.943,4.529,11.121,8.204,8.527,5.724,10.694,5.111,11.02,4.925,4.343,4.978,5.906,2.265,4.961,7.143,4.089,6.02,4.654,2.555,7.144,3.559,5.085,1.838,1.477,1.378,3.821,5.174,4.386,1.946,1.421,1.349,4.37,1.744,2.52,0.836,0.703,0.913,1.697,2.51,2.545,0.757,0.722,0.895,2.541,0.937,1.246,0.456,0.361,0.645,0.94,1.252,1.646,0.642,0.437,0.363,0.687,0.655,1.652,0.657,0.744,0.297,0.229,0.528,1.24,0.588,0.289,0.468,0.332,0.43,1.252,0.48,0.487,0.235,0.225,0.443,1.127,0.515,0.53,0.269,0.122,0.374,1.124,0.382,0.38,0.198,0.225,0.353,0.949,0.287,0.438,0.244,0.155,0.282,0.932,0.312,0.331,0.287,0.154,0.228,0.757,0.224,0.364,0.242,0.231,0.148,0.2,0.214,0.167,0.734,0.175,0.236,0.27,0.204,0.217,0.171,0.57,0.152,0.2,0.145,0.294,0.214,0.201,0.154,0.554,0.146,0.165,0.247,0.2,0.203,0.166,0.451,0.082,0.116,0.224,0.075,0.435,0.068,0.148,0.226,0.116,0.389,0.635,0.424,0.405,0.406,0.452,0.399,0.729,0.481,1.099,1.621,1.076,1.285,1.12,2.325,2.74,0.525,2.393,2.714,0.509,4.746,4.464,5.151,2.088,5.361,2.336,2.409,2.482,3.802,8.376,8.153,3.719,3.629,8.754,8.692,3.632,8.421,2.721,2.756,8.581,3.822,1.905,7.564,3.678,1.882,7.359,0.747,1.585,2.737,0.638,2.686,1.53,3.119,1.412,0.472,1.613,0.482,3.45,0.4,1.408,1.102,0.568,1.394,0.458,0.258,0.326,0.32,0.518,0.409,0.13,0.958,0.532,0.71,0.398,0.392,0.215,0.4,0.395,0.413,0.174,0.119,0.182,0.08,0.405,0.356,0.356,0.537,0.269,0.076,-0.017,0.27,0.16,0.101,0.05,0.136,0.54,0.277,0.27,0.543,0.238,0.058,0.239,0.005,0.17,0.058,0.003,0.15,0.542,0.248,0.249,0.543,0.196,0.05,0.196,0.041,0.161,0.051,0.034,0.158,0.539,0.203,0.204,0.052,0.092,0.177,0.12,0.627,0.149,0.05,0.093,0.163,0.127,0.619,0.157,0.17,0.202,0.209,0.413,0.078,0.072,0.08,0.404,0.183,0.193,0.164,0.216,0.148,0.097,0.129,0.07,0.071,0.085,0.155,0.133,0.207,0.15,0.216,0.133,0.107,0.045,0.112,0.154,0.06,0.058,0.042,0.225,0.128,0.149,0.092,0.131,0.132,0.077,0.098,0.105,0.054,0.062,0.043,0.107,0.091,0.077,0.079,0.053,0.108,0.09,0.022,0.05,0.079,0.054,0.071,0.094,0.098,0.037,0.039,0.017,0.021,0.047,0.051,0.094,0.107,0.089,0.106,0.103,0.092,0.071,0.078,0.036,0.042,0.019,0.045,0.018,0.068,0.056,0.017,0.023,0.034,0.086,0.079,0.042,0.053,0.065,0.066,0.074,0.068,0.075,0.03,0.033,0.023,0.023,0.025,0.005,0.086,0.075,0.046,0.059,0.068,0.059,0.075,0.073,0.072,0.07,0.076,0.02,0.027,0.006,0.05,0.023,0.037,0.038,0.023,0.031,0.059,0.06,0.017,0.047,0.045,0.049,0.049,0.062,0.066,0.064,0.061,0.061,0.036,0.038,0.017,0.049,0.058,0.015,0.016,0.001,0.046,0.044,0.062,0.061,0.066,0.066,0.015,0.017,0.001,0.034,0.05,0.05,0.036,0.041,0.062,0.066,0.022,0.05,0.04,0.04,0.059,0.066,0.066,0.062,0.061,0.021,0.045,0.047,0.058,0.07,0.015,0.016,0.006,0.039,0.039,0.06,0.061,0.063,0.015,0.015,0.006,0.051,0.054,0.066,0.067,0.076,0.08,0.045,0.055,0.047,0.047,0.045,0.07,0.076,0.074,0.073,0.086,0.075,0.072,0.077,0.052,0.021,0.025,0.019,0.045,0.042,0.076,0.067,0.018,0.023,0.02,0.071,0.09,0.085,0.102,0.075,0.091,0.093,0.103,0.092,0.105,0.077,0.098,0.069,0.058,0.107,0.037,0.042,0.041,0.065,0.053,0.088,0.098,0.034,0.04,0.046,0.123,0.129,0.129,0.101,0.105,0.089,0.13,0.092,0.132,0.129,0.096,0.054,0.059,0.151,0.085,0.105,0.094,0.089,0.055,0.06,0.085,0.222,0.202,0.151,0.222,0.125,0.215,0.152,0.198,0.071,0.071,0.165,0.125,0.128,0.159,0.06,0.087,0.135,0.407,0.215,0.171,0.402,0.192,0.155,0.052,0.09,0.161,0.143,0.175,0.055,0.082,0.163,0.621,0.197,0.623,0.195,0.053,0.037,0.159,0.188,0.189,0.051,0.04,0.166,0.537,0.239,0.543,0.238,0.058,0.005,0.168,0.236,0.237,0.055,0.009,0.164,0.545,0.261,0.543,0.264,0.09,-0.017,0.179,0.26,0.259,0.089,-0.013,0.176,0.531,0.365,0.534,0.35,0.242,0.046,0.24,0.474,0.357,0.37,0.261,0.241,0.051,0.43,0.687,0.298,0.414,0.409,1.285,0.382,1.172,0.456,0.451,0.557,0.806,0.345,1.429,1.296,0.903,0.3,0.592,1.874,0.949,0.507,0.77,1.03,2.766,3.405,1.603,1.903,2.527,3.726,1.321,2.064,7.375,3.594,2.716,7.523,3.846,2.739,8.568,3.632,8.418,3.632,8.705,3.708,8.755,3.799,8.194,2.41,2.375,8.371,2.482,2.191,5.298,4.548,0.706,5.111,4.414,0.618,2.33,2.641,2.345,2.726,1.154,1.33,1.06,0.727,1.685,1.103,0.439,0.443,0.38,0.113,0.409,0.427,0.378,0.616,0.08,0.395,0.227,0.158,0.228,0.163,0.042,0.142,0.209,0.439,0.447,0.069,0.124,0.215,0.199,0.203,0.168,0.203,0.17,0.175,0.131,0.235,0.558,0.573,0.148,0.14,0.3,0.216,0.196,0.221,0.167,0.215,0.231,0.281,0.733,0.762,0.233,0.131,0.382,0.251,0.212,0.29,0.17,0.214,0.306,0.318,0.932,0.957,0.295,1.13,0.531,0.439,0.141,0.292,0.233,0.367,0.191,0.227,0.368,0.366,1.119,1.24,0.555,0.137,0.436,0.531,0.371,0.266,0.455,0.248,0.232,0.439,0.441,1.245,1.644,0.632,0.672,0.36,0.437,0.287,0.548,0.312,0.258,0.618,0.695,1.658,2.546,0.945,0.391,1.257,0.663,0.446,0.671,0.447,0.358,0.912,1.252,2.558,4.445,1.583,2.469,0.767,0.927,0.805,0.923,0.812,0.723,1.762,2.55,4.381,3.632,7.427,3.216,6.976,1.41,5.115,1.406,1.921,10.877,1.382,1.951,5.096,1.496,5.79,7.07,4.836,8.153,11.112,8.108,2.748,2.329,4.791,16.815,12.848,2.389,4.232,4.89,10.064,11.101,7.094,5.981,14.316,3.22,10.016,28.759,12.487,9.469,5.878,4.596,9.751,11.724,17.08,9.149,5.049,6.499,10.609,32.096,7.526,10.041,2.947,3.913,12.177,9.072,30.019,8.583,6.062,5.836,9.042,25.99,9.704,6.552,6.049,7.987,2.979,9.741,7.312,31.387,10.531,5.897,5.348,8.369,5.652,6.21,17.197,8.945,5.919,5.807,8.359,7.178,4.767,8.604,14.446,7.046,26.393,8.994,3.743,3.427,4.405,3.819,3.757,2.404,2.547,10.527,4.535,8.006,7.317,4.702,-0.901,3.752,4.714,4.731,3.422,10.721,6.742,3.711,18.171,5.676,6.141,2.984,6.175,6.154,5.353,4.088,4.982,5.115,4.4,6.436,5.49,6.117,11.809,4.655,2.616,3.24,4.341,4.71,2.581,4.468,2.121,4.477,2.523,6.677,2.925,0.755,2.039,0.739,0.512,2.022,2.508,0.645,2.925,0.843,0.427,0.574,0.211,0.635,0.455,0.782,0.379,0.595,0.796,0.697,0.217,0.801,0.493,0.586,0.597,0.586,0.322,0.365,0.49,0.357,0.223,0.199,0.262,0.318,0.233,0.161,0.216,0.2,0.208,0.201,0.194,0.148,0.176,0.18,0.175,0.16,0.181,0.156,0.163,0.167,0.164,0.148,0.167,0.157,0.158,0.158,0.158,0.155,0.158,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.157,0.158,0.157,0.157,0.157,0.157,0.158,0.158,0.158,0.158,0.158,0.157,0.157,0.158,0.085,0.172,0.155,0.3,0.15,0.155,0.151,0.158,0.151,0.157,0.158,0.159,0.206,0.076,0.136,0.126,0.1,0.151,0.13,0.153,0.13,0.158,0.153,0.137,0.128,0.125,0.116,0.114,0.126,0.108,0.171,0.128,0.129,0.138,0.127,0.113,0.13,0.306,0.141,0.14,0.133,0.144,0.079],
    [0.084,0.079,0.08,0.075,0.068,0.083,0.07,0.08,0.086,0.119,0.086,0.078,0.08,0.093,0.07,0.075,0.073,0.11,0.081,0.085,0.077,0.112,0.087,0.071,0.259,0.113,0.092,0.075,0.258,0.118,0.118,0.154,0.153,0.179,0.149,0.147,0.184,0.156,0.157,0.173,0.173,0.171,0.174,0.174,0.178,0.178,0.167,0.174,0.178,0.177,0.177,0.177,0.179,0.174,0.176,0.175,0.176,0.176,0.176,0.175,0.175,0.175,0.175,0.175,0.176,0.175,0.175,0.175,0.175,0.175,0.176,0.175,0.177,0.176,0.176,0.177,0.174,0.174,0.186,0.182,0.186,0.182,0.165,0.166,0.202,0.196,0.201,0.196,0.178,0.179,0.218,0.234,0.241,0.223,0.226,0.223,0.253,0.252,0.291,0.357,0.357,0.405,0.399,0.548,0.547,0.643,0.656,0.664,0.664,0.875,0.899,0.775,0.237,0.253,0.494,0.497,0.532,0.475,0.675,0.652,0.905,0.819,2.156,0.804,1.02,2.24,0.891,2.688,2.684,4.558,3.329,2.046,4.639,3.857,4.525,4.318,5.921,3.339,5.142,6.599,7.506,5.725,3.74,7.466,7.61,6.429,3.75,6.007,5.827,3.593,13.134,5.443,7.175,7.14,4.107,5.565,8.868,12.342,7.627,5.494,3.943,0.224,4.158,2.664,4.348,3.666,4.579,20.943,6.736,12.219,10.0,4.186,10.75,6.633,9.528,19.787,9.932,2.557,8.055,7.427,4.557,4.151,30.227,6.807,6.647,5.443,16.897,7.234,12.265,8.97,30.055,7.284,6.623,11.375,8.972,6.344,5.862,36.943,11.464,8.604,3.546,10.478,11.905,36.975,9.054,33.755,14.049,5.694,11.902,10.183,6.186,33.166,10.735,13.089,3.725,11.903,3.134,18.944,15.22,10.941,15.243,7.458,11.163,5.004,19.79,8.047,10.877,11.511,6.815,4.836,12.574,9.404,9.546,6.636,12.097,5.481,12.46,5.582,4.868,5.558,6.671,2.454,5.626,8.023,4.614,6.804,5.2,2.774,8.027,4.002,5.672,2.046,1.652,1.504,4.295,5.773,4.895,2.166,1.592,1.471,4.876,1.954,2.811,0.921,0.78,0.998,1.901,2.799,2.827,0.835,0.801,0.978,2.822,1.048,1.389,0.498,0.399,0.704,1.051,1.396,1.824,0.717,0.478,0.401,0.768,0.715,1.831,0.735,0.83,0.322,0.25,0.575,1.373,0.657,0.313,0.526,0.365,0.467,1.386,0.538,0.545,0.254,0.245,0.482,1.249,0.576,0.589,0.292,0.13,0.406,1.245,0.429,0.426,0.213,0.246,0.383,1.053,0.325,0.487,0.265,0.168,0.305,1.034,0.351,0.371,0.31,0.165,0.248,0.841,0.256,0.406,0.26,0.251,0.16,0.215,0.23,0.177,0.817,0.187,0.268,0.303,0.221,0.232,0.182,0.636,0.18,0.211,0.151,0.329,0.232,0.214,0.16,0.619,0.175,0.171,0.278,0.216,0.216,0.173,0.502,0.124,0.142,0.24,0.084,0.484,0.112,0.178,0.242,0.126,0.423,0.785,0.502,0.499,0.438,0.532,0.509,0.852,0.587,1.326,1.931,1.333,1.586,1.291,2.647,3.339,0.672,2.727,3.305,0.558,5.351,5.05,5.975,2.334,6.206,2.612,2.677,2.765,4.152,9.429,9.185,4.066,3.914,9.745,9.686,3.922,9.315,2.898,2.936,9.484,4.211,2.036,8.264,4.054,2.012,8.043,0.813,1.729,2.992,0.696,2.936,1.669,3.392,1.533,0.506,1.752,0.518,3.75,0.438,1.536,1.193,0.62,1.519,0.493,0.28,0.355,0.342,0.56,0.444,0.138,1.036,0.578,0.771,0.43,0.426,0.231,0.434,0.429,0.451,0.185,0.132,0.193,0.084,0.437,0.386,0.387,0.579,0.292,0.08,-0.016,0.293,0.169,0.109,0.057,0.144,0.583,0.3,0.293,0.586,0.259,0.06,0.26,0.004,0.18,0.06,0.005,0.158,0.585,0.269,0.271,0.585,0.213,0.052,0.214,0.042,0.17,0.053,0.035,0.167,0.581,0.221,0.222,0.055,0.098,0.193,0.126,0.674,0.163,0.052,0.099,0.178,0.134,0.667,0.171,0.184,0.218,0.227,0.443,0.083,0.078,0.083,0.434,0.198,0.209,0.178,0.231,0.16,0.104,0.137,0.074,0.077,0.089,0.168,0.145,0.221,0.162,0.234,0.142,0.115,0.048,0.121,0.167,0.065,0.063,0.043,0.243,0.139,0.162,0.1,0.141,0.143,0.081,0.105,0.113,0.058,0.067,0.044,0.116,0.1,0.081,0.084,0.056,0.116,0.097,0.023,0.053,0.084,0.057,0.076,0.102,0.107,0.04,0.043,0.017,0.022,0.049,0.055,0.101,0.116,0.098,0.115,0.112,0.1,0.076,0.083,0.039,0.046,0.019,0.048,0.018,0.075,0.063,0.018,0.024,0.036,0.093,0.085,0.044,0.056,0.07,0.072,0.081,0.075,0.082,0.032,0.035,0.023,0.027,0.029,0.007,0.093,0.081,0.049,0.064,0.075,0.065,0.082,0.08,0.077,0.075,0.082,0.023,0.031,0.007,0.053,0.023,0.039,0.04,0.024,0.032,0.063,0.064,0.018,0.053,0.051,0.052,0.052,0.067,0.071,0.069,0.067,0.067,0.038,0.04,0.018,0.052,0.062,0.02,0.02,0.006,0.052,0.05,0.068,0.067,0.072,0.072,0.02,0.021,0.006,0.036,0.053,0.053,0.038,0.044,0.066,0.071,0.023,0.053,0.045,0.045,0.064,0.072,0.072,0.068,0.067,0.022,0.048,0.05,0.063,0.075,0.02,0.021,0.007,0.044,0.045,0.067,0.067,0.069,0.019,0.02,0.007,0.054,0.058,0.07,0.072,0.082,0.086,0.047,0.059,0.049,0.053,0.051,0.075,0.082,0.081,0.08,0.093,0.081,0.077,0.083,0.055,0.024,0.029,0.019,0.051,0.047,0.083,0.074,0.021,0.027,0.02,0.077,0.097,0.092,0.109,0.079,0.097,0.1,0.111,0.1,0.113,0.082,0.105,0.076,0.064,0.116,0.04,0.046,0.042,0.072,0.059,0.096,0.106,0.036,0.044,0.047,0.133,0.139,0.137,0.108,0.114,0.098,0.14,0.101,0.143,0.137,0.103,0.058,0.064,0.164,0.089,0.114,0.103,0.097,0.059,0.065,0.089,0.24,0.217,0.163,0.24,0.137,0.23,0.165,0.215,0.076,0.077,0.179,0.132,0.14,0.173,0.064,0.093,0.142,0.437,0.231,0.186,0.432,0.207,0.169,0.054,0.096,0.17,0.156,0.19,0.057,0.087,0.172,0.669,0.214,0.671,0.213,0.055,0.038,0.168,0.205,0.206,0.053,0.041,0.175,0.579,0.259,0.584,0.258,0.061,0.004,0.177,0.257,0.257,0.057,0.008,0.174,0.587,0.283,0.585,0.287,0.095,-0.018,0.19,0.282,0.281,0.093,-0.013,0.186,0.572,0.397,0.576,0.38,0.26,0.052,0.256,0.512,0.387,0.402,0.279,0.259,0.057,0.465,0.746,0.325,0.447,0.445,1.397,0.411,1.269,0.492,0.484,0.605,0.875,0.375,1.551,1.413,0.976,0.329,0.644,2.041,1.027,0.553,0.851,1.116,3.02,3.701,1.749,2.033,2.772,4.049,1.453,2.209,8.06,3.963,2.894,8.221,4.239,2.917,9.47,3.921,9.311,3.918,9.703,4.055,9.746,4.15,9.23,2.674,2.64,9.425,2.765,2.45,6.142,5.137,0.85,5.933,4.996,0.762,2.654,3.232,2.67,3.326,1.326,1.631,1.314,0.848,2.011,1.323,0.528,0.518,0.489,0.121,0.443,0.503,0.473,0.769,0.088,0.429,0.245,0.164,0.244,0.169,0.084,0.166,0.224,0.487,0.498,0.109,0.149,0.232,0.21,0.217,0.178,0.216,0.18,0.182,0.157,0.263,0.623,0.639,0.176,0.145,0.336,0.232,0.21,0.237,0.178,0.232,0.263,0.315,0.816,0.847,0.266,0.141,0.426,0.27,0.23,0.313,0.182,0.232,0.345,0.356,1.035,1.062,0.335,1.252,0.594,0.489,0.153,0.316,0.252,0.398,0.205,0.247,0.414,0.411,1.24,1.373,0.62,0.147,0.49,0.59,0.403,0.289,0.495,0.268,0.252,0.493,0.494,1.379,1.822,0.707,0.752,0.396,0.474,0.312,0.597,0.338,0.281,0.692,0.777,1.838,2.828,1.057,0.431,1.402,0.724,0.488,0.732,0.489,0.394,1.02,1.396,2.841,4.959,1.777,2.756,0.852,1.013,0.887,1.009,0.895,0.802,1.975,2.844,4.888,4.081,8.338,3.624,7.902,1.577,5.72,1.534,2.128,12.31,1.508,2.172,5.684,1.676,6.545,7.946,5.486,9.365,12.617,9.075,3.125,2.525,5.34,19.124,14.92,2.593,4.737,5.457,11.404,12.547,8.147,6.818,16.303,3.427,11.197,33.029,14.823,11.478,6.743,4.916,10.856,13.528,19.4,10.776,5.328,7.244,11.464,37.037,9.255,11.799,2.937,4.299,13.183,11.017,34.451,10.486,6.635,6.253,9.833,30.053,10.912,7.557,7.13,8.645,3.142,10.659,8.872,36.265,12.626,6.571,5.946,9.228,6.207,6.821,19.862,9.992,6.724,6.631,9.537,8.045,5.324,9.682,16.419,7.761,30.49,10.713,4.131,3.825,4.887,4.215,4.19,2.673,2.819,12.104,5.155,9.065,8.238,5.374,-1.04,4.255,5.324,5.334,3.901,12.122,7.604,4.258,20.946,6.557,7.023,3.386,6.979,6.946,6.051,4.624,5.614,5.764,4.96,7.303,6.199,6.904,13.506,5.258,2.979,3.679,4.917,5.311,2.92,5.037,2.401,5.065,2.862,7.596,3.313,0.859,2.31,0.841,0.586,2.29,2.846,0.737,3.325,0.964,0.476,0.655,0.233,0.726,0.504,0.887,0.424,0.663,0.888,0.776,0.24,0.893,0.55,0.653,0.665,0.653,0.36,0.407,0.547,0.398,0.249,0.223,0.292,0.355,0.26,0.18,0.241,0.223,0.232,0.224,0.217,0.166,0.197,0.201,0.195,0.179,0.202,0.174,0.183,0.186,0.183,0.165,0.186,0.176,0.176,0.176,0.177,0.173,0.177,0.176,0.175,0.175,0.175,0.176,0.175,0.176,0.176,0.175,0.176,0.176,0.175,0.175,0.175,0.176,0.176,0.176,0.176,0.176,0.176,0.175,0.176,0.095,0.192,0.173,0.335,0.168,0.173,0.169,0.176,0.168,0.175,0.177,0.178,0.231,0.085,0.152,0.141,0.112,0.168,0.145,0.171,0.145,0.176,0.171,0.153,0.142,0.14,0.13,0.128,0.141,0.12,0.191,0.143,0.144,0.154,0.142,0.126,0.145,0.341,0.157,0.156,0.149,0.161,0.089]
  ],
  hingeTips: [
    [[295.2,173.0],[344.8,173.0]],
    [[282.32,173.01],[357.68,173.0]],
    [[269.43,173.01],[370.57,173.0]],
    [[256.54,173.01],[383.47,173.0]],
    [[243.63,173.0],[396.37,173.0]],
    [[230.73,173.0],[409.28,173.0]],
    [[217.82,173.0],[422.18,173.0]],
    [[204.91,172.99],[435.09,173.0]],
    [[192.01,172.99],[448.0,173.0]],
    [[179.1,172.99],[460.9,173.0]]
  ],
  frameStrain: [
    0.0,
    51.906,
    103.872,
    155.872,
    207.891,
    259.923,
    311.96,
    363.999,
    416.037,
    468.068
  ]
};

;
/* _frame-load.js */
// Geometry, per-triangle engineering strain and hinge-tip separation are reconstructed
// from the saved solutions by generate_frame_surface.py, before display rounding.
window.mountFrameLoad = function (bay) {
  const sweep = window.frameSweep;
  const last = sweep.positions.length - 1;
  // Piecewise-linear % scale; every tick has an explicit numeric label. The two
  // low-strain intervals reveal the outer folds and the centre of the struts.
  const ticks = [-2, 0, 2, 10, 40];
  const colours = [[90,164,207], [159,155,155], [238,191,126], [241,130,72], [192,49,55]];
  const shadesPerInterval = 24;
  const lastShade = (ticks.length - 1) * shadesPerInterval;
  function shadeFor(value) {
    let right = 1;
    while (right < ticks.length - 1 && value > ticks[right]) right++;
    const fraction = (value - ticks[right - 1]) / (ticks[right] - ticks[right - 1]);
    return Math.round((right - 1 + fraction) * shadesPerInterval);
  }
  const groups = sweep.principal.map(values => {
    const buckets = Array.from({length: lastShade + 1}, () => []);
    values.forEach((value, i) => buckets[shadeFor(value)].push(sweep.triangles[i]));
    return buckets;
  });
  const reader = bay.closest('.reader');
  const figure = document.createElement('figure');
  figure.className = 'pc-figure load-study';
  const rangeId = 'frame-extension-' + document.querySelectorAll('.load-study').length;
  figure.innerHTML = `
    <div class="pc-head"><span class="pc-title">Frame under load</span><span class="pc-kicker">COMSOL</span></div>
    <div class="pc-stage">
      <svg viewBox="0 0 640 346" role="img" aria-label="The frame opens around the transistor on its upper mounting pad. The view stays centred between the grips.">
        <desc>Each colour shows the largest principal engineering strain on one triangle of the top surface. Blue marks compression, grey marks zero, and warmer colours indicate extension. The dashed line joins the two inward-facing hinge tips. Global strain is the increase in their horizontal separation divided by the initial model gap of 3.242 mm. The fabricated test frame had a 4.44 mm initial gap.</desc>
        <path class="load-outline" fill-rule="evenodd"/>
        <g class="load-field"></g>
        <path class="load-tip-span"/>
        <path class="load-tip-ends"/>
        <path class="load-device-leader"/>
      </svg>
      <abbr class="load-device-label" title="Graphene field-effect transistor">GFET</abbr>
    </div>
    <div class="load-controls">
      <label for="${rangeId}">Global strain <span class="load-global"></span></label>
      <input id="${rangeId}" type="range" min="0" max="100" step="any" value="0" aria-label="Global frame strain between the inward-facing hinge tips">
      <button type="button" class="pc-action">Apply strain</button>
    </div>
    <figcaption>
      <div class="load-field-heading"><span>Max. principal surface strain</span><span class="load-step"></span></div>
      <div class="load-ramp" aria-hidden="true"></div>
      <div class="load-ticks" aria-label="Strain scale">${ticks.map(value => '<span>' + value + '%</span>').join('')}</div>
    </figcaption>`;
  const stage = figure.querySelector('.pc-stage');
  const outline = stage.querySelector('.load-outline');
  const field = stage.querySelector('.load-field');
  const tipSpan = stage.querySelector('.load-tip-span');
  const deviceLeader = stage.querySelector('.load-device-leader');
  const tipEnds = stage.querySelector('.load-tip-ends');
  const paths = Array.from({length: lastShade + 1}, (_, band) => {
    const left = Math.min(Math.floor(band / shadesPerInterval), colours.length - 2);
    const fraction = band / shadesPerInterval - left;
    const rgb = colours[left].map((v, i) => Math.round(v + (colours[left + 1][i] - v) * fraction));
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.style.color = 'rgb(' + rgb.join(',') + ')';
    field.append(path);
    return path;
  });
  const transistor = window.deviceInset('Transistor on its parylene island, enlarged on the upper pad.');
  stage.append(transistor);
  bay.append(figure);

  const range = figure.querySelector('input');
  const play = figure.querySelector('button');
  const stepLabel = figure.querySelector('.load-step');
  const globalLabel = figure.querySelector('.load-global');
  figure.style.setProperty('--load-ramp', colours.map(rgb => 'rgb(' + rgb.join(',') + ')').join(','));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const explicitlyPaused = () => reader.dataset.motionChoice === 'pause';
  const reducedSteps = () => reduced.matches && reader.dataset.motionChoice !== 'play';
  const nearestSaved = value => Math.round(value * last) / last;
  let position = 0;
  let pageFraction = 0;
  let lastReaderTop = reader.scrollTop;
  let manualAnchor = null;
  let animation = 0;
  let target = 0;
  let playing = false;
  let dragging = false;
  let lastReading = -1;

  function render(t) {
    t = Math.max(0, Math.min(1, t));
    position = t;
    const full = t >= 1;
    const load = t * last;
    const lower = Math.floor(load);
    const upper = Math.min(last, lower + 1);
    const interpolate = (a, b) => a + (b - a) * (load - lower);
    const points = sweep.positions[lower].map(([x, y], i) => {
      const end = sweep.positions[upper][i];
      return interpolate(x, end[0]).toFixed(2) + ',' + interpolate(y, end[1]).toFixed(2);
    });
    outline.setAttribute('d', sweep.boundary.map(loop => 'M' + loop.map(i => points[i]).join('L') + 'Z').join(''));
    const tips = sweep.hingeTips[lower].map((point, i) =>
      point.map((v, axis) => interpolate(v, sweep.hingeTips[upper][i][axis])));
    tipSpan.setAttribute('d', 'M' + tips[0].join(',') + 'L' + tips[1].join(','));
    tipEnds.setAttribute('d', tips.map(([x, y]) => 'M' + x + ',' + (y - 3.5) + 'v7').join(''));
    const padX = interpolate(sweep.pad[lower][0], sweep.pad[upper][0]);
    const padY = interpolate(sweep.pad[lower][1], sweep.pad[upper][1]);
    stage.style.setProperty('--pad-x', padX / 640 * 100 + '%');
    stage.style.setProperty('--pad-y', padY / 346 * 100 + '%');
    deviceLeader.setAttribute('d', 'M' + (padX + 11) + ',' + (padY - 7) + ' L380,18 H496');
    const nearest = Math.round(load);
    groups[nearest].forEach((triangles, band) => {
      // One same-colour path per shade avoids rebuilding 1,276 DOM nodes.
      if (!triangles.length && nearest === lastReading) return;
      const d = triangles.map(([a, b, c]) => 'M' + points[a] + 'L' + points[b] + 'L' + points[c] + 'Z');
      paths[band].setAttribute('d', d.join(''));
    });
    // The displayed tips move linearly between adjacent saved positions, so
    // their gap and its global engineering strain follow the same interpolation.
    const frameStrain = interpolate(sweep.frameStrain[lower], sweep.frameStrain[upper]);
    globalLabel.textContent = Math.round(frameStrain) + '%';
    if (nearest !== lastReading) {
      stepLabel.textContent = 'Step ' + (nearest + 1) + '/' + (last + 1);
      lastReading = nearest;
    }
    if (!dragging) range.value = String(t * 100);
    range.setAttribute('aria-valuetext', globalLabel.textContent + ' global model strain. Local field from saved step ' + (nearest + 1) + ' of ' + (last + 1));
    play.textContent = playing ? 'Pause' : full ? 'Release' : 'Apply strain';
    play.setAttribute('aria-label', playing ? 'Pause frame motion' : full ? 'Release frame extension' : 'Apply strain to the frame');
  }
  function stop() {
    cancelAnimationFrame(animation);
    animation = 0;
    playing = false;
  }
  function anchorHere() {
    manualAnchor = { scroll: pageFraction, position };
    lastReaderTop = reader.scrollTop;
  }
  function settle(value) {
    target = value;
    if (animation) return;
    let previous = performance.now();
    function step(now) {
      const dt = Math.max(0, Math.min(80, now - previous));
      previous = now;
      const next = position + (target - position) * (1 - Math.exp(-dt / 100));
      if (Math.abs(target - next) < .001) { animation = 0; render(target); return; }
      render(next);
      animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  }
  window.followFigureScroll(reader, stage, fraction => {
    const scrolled = Math.abs(reader.scrollTop - lastReaderTop) >= .5;
    lastReaderTop = reader.scrollTop;
    pageFraction = fraction;
    if (dragging || explicitlyPaused()) return;
    // A late layout measurement can move the figure inside a stationary
    // reader. Keep a manually selected strain until the reader scrolls.
    if (manualAnchor && !scrolled) { anchorHere(); return; }
    if (playing) { stop(); anchorHere(); }
    let next = fraction;
    if (manualAnchor) {
      const a = manualAnchor;
      if (fraction < a.scroll) next = a.position * fraction / a.scroll;
      else if (fraction > a.scroll) next = a.position + (1 - a.position) * (fraction - a.scroll) / (1 - a.scroll);
      else next = a.position;
      if (fraction === 0 || fraction === 1) manualAnchor = null;
    }
    if (reducedSteps()) render(nearestSaved(next));
    else settle(next);
  });
  range.addEventListener('pointerdown', () => { stop(); dragging = true; });
  function finishDrag() { if (dragging) { dragging = false; anchorHere(); } }
  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);
  range.addEventListener('input', () => { stop(); render(Number(range.value) / 100); anchorHere(); });
  range.addEventListener('keydown', event => {
    const load = position * last;
    let next;
    if (['ArrowRight', 'ArrowUp'].includes(event.key)) next = Math.floor(load + .000001) + 1;
    else if (['ArrowLeft', 'ArrowDown'].includes(event.key)) next = Math.ceil(load - .000001) - 1;
    else return;
    event.preventDefault();
    stop();
    render(Math.max(0, Math.min(last, next)) / last);
    anchorHere();
  });
  play.addEventListener('click', () => {
    const wasPlaying = playing;
    stop();
    anchorHere();
    if (wasPlaying) { render(position); return; }
    const from = position, to = from >= 1 ? 0 : 1;
    if (explicitlyPaused() || reducedSteps()) { render(to); anchorHere(); return; }
    const start = performance.now(), duration = Math.max(450, Math.abs(to - from) * 2350);
    playing = true;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      if (t === 1) { stop(); render(to); anchorHere(); return; }
      render(from + (to - from) * t * t * (3 - 2 * t));
      animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  });
  function syncMotion() {
    stop();
    manualAnchor = null;
    if (explicitlyPaused() || dragging) render(position);
    else if (reducedSteps()) render(nearestSaved(pageFraction));
    else settle(pageFraction);
  }
  new MutationObserver(syncMotion).observe(reader, {attributes:true, attributeFilter:['data-motion-choice']});
  reduced.addEventListener('change', syncMotion);
  render(0);
};

;
/* _history-field.js */
// The bright opening sheet settles into a faint print behind the appointments.
// Cache that impression once per viewport. Only its position follows the reader.
(() => {
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => { const f = clamp(n); return f*f*(3-2*f); };
  const mix = (a,b,f) => a+(b-a)*f;
  let print, printProgress;
  let movingPrint, stamp = -1, quietMap;
  const protectedAreas = [
    '.job .entry', '.course-subjects > div', '.pc-stage', '.pc-head', '.pc-scale',
    '.pc-caption', '.device-sections', '.coverage-copy', '.coverage-meta', '.jobs figcaption'
  ].join(',');

  // Rasterize soft reading pockets when the page moves. One small texture
  // protects both columns, including when several entries fit on one screen.
  function readingMap(reader,w,h,hushed) {
    const ratio=.125, width=Math.ceil(w*ratio), height=Math.ceil(h*ratio);
    if(!quietMap)quietMap=document.createElement('canvas');
    if(quietMap.width!==width)quietMap.width=width;
    if(quietMap.height!==height)quietMap.height=height;
    const ink=quietMap.getContext('2d');
    ink.clearRect(0,0,width,height);
    const viewport=reader.getBoundingClientRect(), range=document.createRange();
    for(const el of reader.querySelectorAll(protectedAreas)){
      const rect=el.getBoundingClientRect();
      if(rect.bottom<viewport.top-65 || rect.top>viewport.bottom+65 || !rect.width || !rect.height)continue;
      const plot=el.classList.contains('pc-stage');
      range.selectNodeContents(el);
      const content=plot?rect:range.getBoundingClientRect();
      if(!content.width || !content.height)continue;
      const x=(content.left-viewport.left)*ratio, y=(content.top-viewport.top)*ratio;
      const rw=content.width*ratio,rh=content.height*ratio;
      // Nested rounded silhouettes taper the edge even on devices without
      // canvas filter support. Only the innermost portion strongly dims ink.
      const radius=plot?7:4;
      ink.fillStyle=plot?'rgba(0,0,0,.36)':hushed?'rgba(0,0,0,.25)':'rgba(0,0,0,.16)';
      for(let feather=radius;feather>=0;feather-=1){
        ink.beginPath();
        ink.roundRect(x-feather,y-feather,rw+2*feather,rh+2*feather,feather+1);
        ink.fill();
      }
    }
    return quietMap;
  }

  window.historyFieldCamera = function(reader, distance) {
    const w = reader.clientWidth, h = reader.clientHeight;
    const travel = clamp(reader.scrollTop / Math.max(1, distance));
    const handoff = smooth(travel);
    const compact = w < 600;
    const heroH = Math.min(h, Math.max(565, w*.91));
    const projects = reader.querySelector('#selected-projects');
    const remaining = projects.getBoundingClientRect().top - reader.getBoundingClientRect().top;
    const overHistory = smooth(remaining/Math.min(240, h*.30));
    const travelAfterDock = Math.max(0, reader.scrollTop-distance);
    const quiet = reader.dataset.paused === 'true';
    const page=reader.closest('.folio');
    const study=page.dataset.historyStudy;
    const hushed=study==='reading-room' || page.hasAttribute('data-living-history');
    if(study==='undertone' || hushed){
      const phase=travelAfterDock/Math.max(1,h);
      // Workroom's reading surface controls ink density in document space,
      // including the section that's visible before the hero has docked.
      const readingSurface=page.hasAttribute('data-workroom-focus');
      const opacity=readingSurface ? 1 : compact?(hushed?.105:.15):(hushed?.13:.19);
      // Pausing the clock must hold the frame where it is. Only deliberate
      // scrolling shifts its position. Reduced motion also removes parallax.
      const shift=matchMedia('(prefers-reduced-motion: reduce)').matches?0:
        Math.sin(phase*.52)*Math.min(66,h*.085);
      return {
        progress:.52*handoff, x:w*mix(compact?.64:.755,hushed?.80:.67,handoff),
        y:mix(heroH*(compact?.54:.43),h*(hushed?.55:.48),handoff),
        width:w,height:h*.79,opacity:mix(1,opacity,smooth(travel*1.15))*overHistory,
        living:true, print:travel===1, offset:shift,
        quietMap:!readingSurface && travel>.64 && overHistory>.002?readingMap(reader,w,h,hushed):null,
        quietStrength:smooth((travel-.64)/.36),
        leaderWeight:0,waferProgress:0,labProgress:0
      };
    }
    return {
      progress:.52*handoff, x:w*mix(compact?.64:.755,compact?.79:.69,handoff),
      y:mix(heroH*(compact?.54:.43), h*.50, handoff),
      width:w, height:h*.79, opacity:mix(1,compact?.074:.098, smooth(travel*1.25))*overHistory,
      print: travel===1, offset:quiet ? 0 : Math.sin(travelAfterDock/Math.max(1,h)*.43)*Math.min(57,h*.065),
      leaderWeight:0, waferProgress:0, labProgress:0
    };
  };

  window.historyWavefront = function(scene) {
    if(scene.living){
      if(scene.anchorOnly)return {x:scene.x,y:scene.y};
      const {w,h,ctx}=scene;
      if(scene.print){
        // Sample the actual traveling sheet at a lower spatial and temporal
        // resolution for the timeline. The parent clock freezes when paused.
        const k=Math.min(.88,980/w), sw=Math.max(1,Math.round(w*k)), sh=Math.max(1,Math.round(h*k));
        const beat=Math.floor(scene.t*12);
        if(!movingPrint || movingPrint.width!==sw || movingPrint.height!==sh) {
          movingPrint=document.createElement('canvas');
          movingPrint.width=sw;movingPrint.height=sh;stamp=-1;
        }
        if(stamp!==beat) {
          const local=movingPrint.getContext('2d');
          local.clearRect(0,0,sw,sh);
          window.wavefrontSheet({...scene,ctx:local,w:sw,h:sh,x:scene.x*k,y:scene.y*k,
            width:scene.width*k,height:scene.height*k,copyBounds:null,copyLines:[]});
          stamp=beat;
        }
        ctx.drawImage(movingPrint,0,scene.offset,w,h);
      } else window.wavefrontSheet(scene);
      if(scene.quietMap){
        ctx.save();ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=scene.quietStrength;
        ctx.drawImage(scene.quietMap,0,0,w,h);ctx.restore();
      }
      return {x:scene.x,y:scene.y+(scene.offset||0)};
    }
    if (!scene.print || scene.anchorOnly) return window.wavefrontSheet(scene);
    const {w,h,ctx} = scene;
    if (!print || print.width!==w || print.height!==h || printProgress!==scene.progress) {
      print = document.createElement('canvas');
      print.width=w;print.height=h;printProgress=scene.progress;
      window.wavefrontSheet({...scene, ctx:print.getContext('2d'), copyBounds:null, copyLines:[]});
    }
    ctx.drawImage(print,0,scene.offset);
    return {x:scene.x, y:scene.y+scene.offset};
  };
})();

;
/* _coop-hero.js */
// Only the opening sheet belongs to the viewport. The frame comparison and
// the five placement entries live in the page's ordinary document flow.
window.makeCareerCamera = function(reader,timeline) {
  const variant = reader.closest('.folio').dataset.coopEdition;
  const project = timeline.first;
  project.querySelector('.entry .summary').textContent =
    'I designed a stretchable frame for graphene transistors. Its hinges open under tension, shielding the device mounted on the broad pad.';
  project.querySelector('.device-thumb figcaption').textContent =
    'Graphene transistor on its parylene island · channel marked';
  const bay = project.querySelector('.analysis-bay');
  window.mountPortfolioComparison(bay,variant);
  reader.classList.add('career-camera');
  if (reader.closest('[data-history-study]')) {
    return ({handoffDistance}) => window.historyFieldCamera(reader,handoffDistance);
  }
  return ({handoffDistance}) => {
    const width = reader.clientWidth, height = reader.clientHeight;
    const travel = Math.min(1,reader.scrollTop/Math.max(1,handoffDistance));
    const heroHeight = Math.min(height,Math.max(565,width*.91));
    const small = width<600;
    return {
      progress:travel*.60, x:width*(small?.64:.755),y:heroHeight*(small?.54:.43)-reader.scrollTop*.63,
      width,height:height*.73,opacity:1-travel*travel*(3-2*travel),
      leaderWeight:0,waferProgress:0,labProgress:0
    };
  };
};

;
/* _bonded-portfolio.js */
(() => {
  const get = selector => document.querySelector(selector);
  const reader = get('.reader'), stage = get('.stage'), field = get('.field'), ambient = get('.ambient');
  const ctx = field.getContext('2d'), far = ambient.getContext('2d'), drawFar = window.makeMotionSheet(far);
  const { opening, renderer, initialCaption, careerScale } = get('.folio').dataset;
  const atomicStudy = get('.folio').hasAttribute('data-atomic-study');
  const wide = get('.folio').hasAttribute('data-wide-study');
  const nativeHandoff = get('.folio').hasAttribute('data-native-handoff');
  const materialView = get('.folio').hasAttribute('data-material-view');
  const waferStudy = get('.folio').hasAttribute('data-wafer-study');
  const labStudy = get('.folio').hasAttribute('data-lab-study');
  const orbitalStudy = get('.folio').hasAttribute('data-orbital-study');
  const channelStudy = get('.folio').hasAttribute('data-channel-study');
  const diagram = renderer ? window[renderer] :
    (opening === 'atom' ? window.singleCarbon : window.carbonHoneycomb);
  const atom = diagram === window.singleCarbon;
  const intro = get('.intro'), legend = get('.legend'), leader = get('.leader');
  const timeline = window.buildLinkedRoles(get('.jobs'));
  if (atomicStudy) window.addRoleHighlights(timeline,reader);
  const syncHistory = wide ? window.addScrollHistory(timeline, reader) : null;
  const history = get('.history'), spacer = get('.space');
  if (nativeHandoff) {
    window.addSelectedWork(reader,timeline);
    const runway=document.createElement('div');
    runway.className='career-runway';
    history.before(runway);
    runway.append(history);
  }
  if(careerScale && !reader.closest('[data-coop-edition]'))window.addWaterlooEvidence(reader,['atlas','cleave','rake'].includes(careerScale)?'raking':careerScale);
  if(materialView){
    window.addCareerRail(reader);
    if (window.refinePhdNotes) window.refinePhdNotes(reader);
    if(!waferStudy)window.addMaterialEvidence(reader,timeline,careerScale);
  }
  const trackCareer=careerScale ? window.makeCareerCamera(reader,timeline) : null;
  const channelDetail=channelStudy ? window.makeChannelDetail?.(reader,timeline) : null;
  const photoFlow=window.makePhotoFlow?.(reader,timeline);
  if(channelStudy && window.addEvidenceLoupe)window.addEvidenceLoupe(reader,careerScale);
  let cameraState;
  let displayedWafer=0, displayedLab=0, lastWaferTime=0;
  const rotatingNoun = get('.rotating-noun');
  const nouns = ['electronic devices.', 'automated test systems.', 'wearable sensors.'];
  const bay = timeline.first.querySelector('.analysis-bay');
  const modelLabel = document.createElement('span');
  modelLabel.className='bay-caption';
  modelLabel.textContent=careerScale?'Transistor channel · graphene lattice':'Graphene channel · atomic-scale model';
  if(materialView)modelLabel.textContent=careerScale==='atlas'?'Graphene · real-space lattice':'Channel material · graphene sheet';
  bay.append(modelLabel);
  const isInline = document.documentElement.classList.contains('inline');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(0,Math.min(1,n));
  const ease = (a,b,v) => {const f=clamp((v-a)/(b-a));return f*f*(3-2*f);};
  const mix = (a,b,f) => a + (b-a)*f;
  let w=0,h=0,unit=0,p=0,clock=.35,last=0,raf=0,layoutDirty=true,visible=true;
  const stressStudy = get('.folio').hasAttribute('data-stress-study');
  const workroom = !!reader.closest('[data-workroom-focus]');
  const defaultMotion=()=> (!workroom && !stressStudy && isInline && (!materialView || waferStudy)) || !reduced.matches;
  let playing=defaultMotion(), mobile=false, focusX=0,focusY=0,weight=1;
  let copyBounds, copyLines=[];
  let markX=0,markY=0,markRight=0,bayLeft=0,bayTop=0;
  let handoffDistance=0, nativeRail=0, pendingSync=0;
  const finish = wide ? 3.20 : 2.14;
  // Keep the existing photo handoff on the same local clock after the sheet hold.
  const dockDelay = wide ? 1.06 : 0;

  // Use the occupied part of each line, including wrapped italic type. Short
  // lines leave real gaps for the slow-moving forms to pass through.
  function measureCopy() {
    const origin=stage.getBoundingClientRect();
    const relative=r=>({left:r.left-origin.left,right:r.right-origin.left,
      top:r.top-origin.top,bottom:r.bottom-origin.top});
    copyBounds=relative(intro.getBoundingClientRect());
    copyLines=[];
    const words=document.createTreeWalker(intro,NodeFilter.SHOW_TEXT);
    const range=document.createRange();
    while(words.nextNode()){
      if(!words.currentNode.textContent.trim())continue;
      range.selectNodeContents(words.currentNode);
      for(const rect of range.getClientRects()){
        if(rect.width && rect.height)copyLines.push(relative(rect));
      }
    }
  }

  function resize(){
    const total = isInline ? (innerWidth<600?557:548) : Math.max(360,innerHeight);
    const mastHeight=get('.mast').offsetHeight;
    const heightRule=nativeHandoff && !isInline && CSS.supports('height','100svh') ?
      'calc(100svh - '+mastHeight+'px)' : (total-mastHeight)+'px';
    get('.folio').style.setProperty('--window',heightRule);
    if(nativeHandoff && w===reader.clientWidth && h===reader.clientHeight)return;
    w=reader.clientWidth;h=reader.clientHeight;mobile=w<600;unit=h*.73;
    if(nativeHandoff){
      // The timeline is a native sticky element with a short, fixed runway.
      // Neither scroll height nor the touch target moves in a scroll callback.
      const firstTop=timeline.first.getBoundingClientRect().top;
      const belowTitle=timeline.first.querySelector('.role').getBoundingClientRect().bottom-firstTop;
      const heroHeight=get('.folio').dataset.transition ? Math.min(h,Math.max(565,w*.91)) : h;
      const peek=Math.max(0,heroHeight-get('.history-head').offsetHeight-belowTitle-14);
      const hold=heroHeight*(mobile?.16:.29);
      spacer.style.height=peek+'px';
      reader.style.setProperty('--peek-top',Math.max(0,peek-Math.min(38,h*.075))+'px');
      reader.style.setProperty('--hold',hold+'px');
      handoffDistance=peek+hold;
    }else handoffDistance=finish*unit;
    const dpr=Math.min(devicePixelRatio||1,1.7);
    for(const c of [field,ambient]){
      c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.getContext('2d').setTransform(dpr,0,0,dpr,0,0);
    }
    leader?.setAttribute('viewBox','0 0 '+w+' '+h);
    sync();
  }
  function sync(){
    if(!w||!h)return;
    photoFlow?.();
    const y=reader.scrollTop, top=reader.getBoundingClientRect().top;
    let railY;
    if(nativeHandoff){
      const f=y/Math.max(1,handoffDistance);
      // Short dwell on the full lattice (8% of the first gesture sequence).
      if(trackCareer)p=Math.min(finish+.16,f*finish);
      else if(f<.41)p=1.51*f/.41;
      else if(f<.49)p=mix(1.51,2.15,(f-.41)/.08);
      else p=Math.min(finish+.16,mix(2.15,finish,(f-.49)/.51));
      railY=Math.max(0,history.getBoundingClientRect().top-top);
      nativeRail=railY;
    }else{
      p=Math.min(finish+.16,y/unit);
      const first=timeline.first,roleEnd=first.querySelector('.role').getBoundingClientRect().bottom-first.getBoundingClientRect().top;
      const reserve=get('.history-head').offsetHeight+roleEnd+14;
      railY=(h-reserve-Math.min(p*13,13))*(1-ease(wide?2.13:.96,finish,p));
      spacer.style.height=(Math.min(y,handoffDistance)+railY)+'px';
    }
    if(materialView){
      reader.classList.toggle('rail-docked',railY<=1);
    }else if(renderer){
      const visibleHeight=mix(railY,h,ease(1.02+dockDelay,1.64+dockDelay,p));
      field.style.clipPath=visibleHeight<h ? 'inset(0 0 '+(h-visibleHeight)+'px 0)' : '';
    }
    const copy=1-ease(.23,.86,p);
    intro.style.opacity=String(copy);intro.style.transform='translateY('+(-h*.08*(1-copy))+'px)';intro.inert=copy<.035;
    if(renderer && copy>.001)measureCopy();
    legend.style.top=Math.max(0,railY-24)+'px';
    const captionOn=atomicStudy ? ease(.52,.76,p) : 1;
    legend.style.opacity=String(captionOn*(1-ease(1.25+dockDelay,1.62+dockDelay,p)));
    if(materialView){
      legend.textContent='';
    }else if(trackCareer){
      legend.textContent='Graphene · one carbon site';
    }else if(atomicStudy){
      legend.textContent=p<1.38 ? 'Graphene · out-of-plane 2p orbital' : 'Graphene · rippling sheet';
    }else{
      legend.textContent=initialCaption && p<.43 ? initialCaption : atom && p<.43 ? 'Neutral carbon · electron shell model' :
        p<(renderer==='carbonEncounter'?1.43:.95) ? 'Graphene · carbon bonds and a 2p orbital' : 'Graphene · rippling sheet';
    }
    const v=reader.getBoundingClientRect(), b=bay.getBoundingClientRect();
    bayLeft=b.left-v.left;bayTop=b.top-v.top;
    focusX=bayLeft+b.width*.51;
    // Use the settled row coordinates as the camera destination, then let the
    // photograph and the atom travel with the actual row when scrolling resumes.
    focusY=bayTop-railY+b.height*(mobile?.33:.48);
    const mark=timeline.channelMark.getBoundingClientRect(), thumb=timeline.thumbnail.getBoundingClientRect();
    markX=mark.right-v.left;markY=mark.top+mark.height/2-v.top;markRight=thumb.right-v.left;
    if(waferStudy)focusY=markY-railY;
    weight=1-ease(h*.26,h*.82,y-handoffDistance);
    modelLabel.style.opacity=String(ease(1.66+dockDelay,2.06+dockDelay,p)*weight);
    const max=Math.max(0,reader.scrollHeight-h);
    const line=h*(.31+.64*ease(max-h*.55,max,y));let active=0;
    timeline.entries.forEach((r,i)=>{if(r.getBoundingClientRect().top-top<line)active=i;});
    timeline.entries.forEach((r,i)=>{r.classList.toggle('current',i===active);if(i===active)r.setAttribute('aria-current','step');else r.removeAttribute('aria-current');});
    const labMotion=syncHistory?.();
    if(trackCareer){
      cameraState=trackCareer({handoffDistance,focusX,focusY,labMotion});
      channelDetail?.sync(cameraState);
      weight=cameraState.opacity;
      modelLabel.style.opacity=String(cameraState.leaderWeight);
      if(orbitalStudy){
        const {progress,contextSheet}=cameraState;
        modelLabel.textContent=careerScale==='bondedzoom'?'Transistor channel · graphene lattice':
          progress>1.22&&!contextSheet?'Channel detail · carbon 2p orbital':'Channel material · graphene sheet';
        let captionOpacity=cameraState.leaderWeight;
        if(contextSheet){
          const labelY=modelLabel.getBoundingClientRect().top-top;
          const cloudRadius=Math.min(cameraState.width,cameraState.height)*.53;
          captionOpacity=(contextSheet.alpha/(channelStudy?.16:.52))*ease(cloudRadius,cloudRadius+25,Math.abs(labelY-cameraState.y));
        }
        modelLabel.style.opacity=String(captionOpacity);
      }
    }
    layoutDirty=true;schedule();
  }
  function callout(site){
    if(!leader || (materialView && careerScale==='atlas'))return;
    const strength=cameraState ? cameraState.leaderWeight : ease(1.48+dockDelay,2.08+dockDelay,p);
    const opacity=strength*weight*ease(32,72,markY)*(1-ease(h-20,h+16,markY));
    leader.style.opacity=String(opacity);
    if(opacity<.01||!site)return;
    if(materialView){
      // Bracket a patch of sheet below its centre. The photo marks a channel
      // area, and has no registration to an individual atom in the drawing.
      const half=Math.min(cameraState.width*.23,103);
      const baseline=site.y+Math.min(34,cameraState.height*.13);
      const left=site.x-half, right=site.x+half;
      const elbow=Math.min(markRight+Math.min(20,w*.025),left-8);
      const path='M '+markX+' '+markY+' H '+elbow+' L '+left+' '+baseline+
        ' H '+right+' v -6 M '+left+' '+baseline+' v -6';
      leader.querySelectorAll('path').forEach(line=>line.setAttribute('d',path));
      return;
    }
    // A horizontal segment clears the contact tips before the line turns
    // towards the very same projected atom used by the orbital renderer.
    const elbow=Math.min(markRight+Math.min(21,w*.025),site.x-22);
    const endX=site.x-6,endY=site.y;
    const near=Math.max(elbow+4,mix(elbow,endX,.72));
    const path='M '+markX+' '+markY+' H '+elbow+' L '+near+' '+endY+' H '+endX;
    leader.querySelectorAll('path').forEach(line=>line.setAttribute('d',path));
    const circle=leader.querySelector('circle');circle.setAttribute('cx',site.x);circle.setAttribute('cy',site.y);
  }
  function paint(){
    ctx.clearRect(0,0,w,h);far.clearRect(0,0,w,h);
    if(rotatingNoun && p<.86){
      const period=5.0, elapsed=clock%period, index=Math.floor(clock/period)%nouns.length;
      if(rotatingNoun.textContent!==nouns[index]){
        rotatingNoun.textContent=nouns[index];measureCopy();
      }
      rotatingNoun.style.opacity=playing ? String(Math.min(ease(0,.24,elapsed),1-ease(period-.22,period,elapsed))) : '1';
    }
    const ambientWeight=ease(1.35+dockDelay,2.15+dockDelay,p);
    if(ambientWeight>.001 && !nativeHandoff)drawFar({w,h,t:clock*.71,mobile,copyWeight:.45},{x:-w*.22,y:h*.09,scale:1.12,alpha:ambientWeight*.13});
    let site;
    if(weight>.001){
      ctx.save();
      // Clip the docked ribbon at the gutter, feathering the edge below.
      const dock=ease(1.15+dockDelay,2.04+dockDelay,p);
      const args={ctx,w,h,t:clock,p,mobile,focusX,focusY,copyBounds,copyLines};
      if(cameraState){
        const scene={...args,...cameraState,variant:careerScale,
          extent:Math.min(cameraState.width,cameraState.height)};
        if(scene.contextSheet){
          ctx.save();
          ctx.globalAlpha=scene.contextSheet.alpha;
          window.wavefrontSheet({...args,...scene.contextSheet,progress:1.32,variant:careerScale});
          ctx.restore();
        }
        if(waferStudy){
          // Clicking a tab can skip its entire scroll interval in one event.
          // Give the pullback a few frames even on a direct jump.
          const dt=clock-lastWaferTime;
          const follow=!playing||scene.progress<2.6||dt>.25 ? 1 : 1-Math.exp(-dt/.065);
          displayedWafer=mix(displayedWafer,scene.waferProgress,follow);
          if(Math.abs(displayedWafer-scene.waferProgress)<.002)displayedWafer=scene.waferProgress;
          scene.waferProgress=displayedWafer;
          if(labStudy){
            displayedLab=mix(displayedLab,scene.labProgress,follow);
            if(Math.abs(displayedLab-scene.labProgress)<.002)displayedLab=scene.labProgress;
            scene.labProgress=displayedLab;
          }
          lastWaferTime=clock;
        }
        site=diagram(scene);
        channelDetail?.clearText(ctx);
        if(waferStudy && scene.progress<.28){
          // Quiet the lower reflection behind the first degree title.
          // Release the fade early so the moving rail can cross the ribbon.
          const filter=ctx.createLinearGradient(0,nativeRail-65,0,nativeRail+48);
          filter.addColorStop(0,'transparent');
          filter.addColorStop(1,'rgba(0,0,0,'+(.90*(1-ease(.01,.28,scene.progress)))+')');
          ctx.save();
          ctx.globalCompositeOperation='destination-out';ctx.fillStyle=filter;ctx.fillRect(0,0,w,h);
          ctx.restore();
        }
      }else site=diagram(args);
      if(!cameraState && dock>.001){
        const edge=bayLeft-(mobile?9:20),fade=Math.min(w*.11,72);
        const mask=ctx.createLinearGradient(edge-fade,0,edge+fade*.55,0);
        mask.addColorStop(0,'rgba(0,0,0,'+dock+')');mask.addColorStop(1,'rgba(0,0,0,0)');
        ctx.globalCompositeOperation='destination-out';ctx.fillStyle=mask;ctx.fillRect(0,0,w,h);
        if(mobile){
          const top=bayTop-railOffset()-16;
          const verticalMask=ctx.createLinearGradient(0,top-22,0,top+25);
          verticalMask.addColorStop(0,'rgba(0,0,0,'+dock+')');verticalMask.addColorStop(1,'rgba(0,0,0,0)');
          ctx.fillStyle=verticalMask;ctx.fillRect(0,0,w,h);
        }
      }
      ctx.restore();
    }
    field.style.opacity=String(weight);callout(site);timeline.tick(clock,reader,layoutDirty);
  }
  function railOffset(){return nativeHandoff?nativeRail:Math.max(0,spacer.getBoundingClientRect().bottom-stage.getBoundingClientRect().top);}
  function frame(now){
    raf=0;if(!visible||document.hidden)return;
    if(layoutDirty||!last||now-last>=35){
      if(playing&&last)clock+=Math.min(.10,(now-last)/1000);
      last=now;paint();layoutDirty=false;
    }
    if(playing)schedule();
  }
  function schedule(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}
  function updateMotion(){
    if(materialView)reader.dataset.paused=String(!playing);
    if(stressStudy && w)sync();
    const motion=get('.motion');
    motion.textContent=playing?'Pause motion':'Play motion';
    motion.title=motion.textContent;
    last=0;layoutDirty=true;schedule();
  }
  function jump(event){event.preventDefault();reader.scrollTop=handoffDistance;sync();}
  get('.intro > a').onclick=get('.history-head a').onclick=jump;
  get('.footer a[href="#top"]')?.addEventListener('click',e=>{e.preventDefault();reader.scrollTop=0;sync();});
  if(waferStudy)window.addReturnRail(reader);
  get('.motion').onclick=()=>{
    playing=!playing;
    if(workroom)reader.dataset.motionChoice=playing?'play':'pause';
    updateMotion();
  };
  reduced.addEventListener('change',()=>{
    if(workroom && reader.dataset.motionChoice)return;
    playing=defaultMotion();updateMotion();
  });
  new ResizeObserver(sync).observe(timeline.thumbnail);
  function onScroll(){
    if(!nativeHandoff){sync();return;}
    if(!pendingSync)pendingSync=requestAnimationFrame(()=>{pendingSync=0;sync();});
  }
  reader.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',resize);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;layoutDirty=true;schedule();}).observe(reader);
  document.addEventListener('visibilitychange',()=>{last=0;layoutDirty=true;schedule();});resize();updateMotion();
  const waferJump=get('.wafer-jump');
  if(waferJump){
    const labs=get('#waterloo-tab-cleanroom');
    const openLab=()=>{labs.click();sync();};
    waferJump.onclick=event=>{event.preventDefault();openLab();labs.focus({preventScroll:true});};
    if(isInline||location.hash==='#actuator-wafer'){
      // Switching tabs changes the pinned panel's height. Measure the open
      // panel before positioning its photograph for a direct entry.
      openLab();
      const frameLab=()=>{
        openLab();
        displayedWafer=cameraState.waferProgress;
        displayedLab=cameraState.labProgress;
      };
      frameLab();
      // A direct file can open before the photos have their natural size.
      // Re-register once after layout settles unless the reader has moved on.
      const pending=new AbortController();
      for(const event of ['pointerdown','wheel','keydown','touchstart'])
        reader.addEventListener(event,()=>pending.abort(),{capture:true,passive:true,signal:pending.signal});
      const photos=[...reader.querySelectorAll('.device-thumb img,.waterloo-spread img')];
      Promise.allSettled([document.fonts.ready,...photos.map(img=>img.decode())]).then(()=>{
        requestAnimationFrame(()=>{
          if(!pending.signal.aborted){sync();frameLab();pending.abort();}
        });
      });
    }
  }
})();

;
/* _timeline-edition.js */
(() => {
  const folio = document.querySelector('[data-timeline-edition]');
  const reader = folio.querySelector('.reader');
  window.mountCoverageEdition(reader,folio.dataset.timelineEdition);

  const notes = reader.querySelector('.doctoral-notes');
  const teaching = document.createElement('div');
  teaching.className = 'academic-contributions';
  teaching.append(notes.querySelector('.course-subjects'),notes.querySelector('.degree-contributions'));
  notes.prepend(teaching);

  const masters = reader.querySelector('#queens-graduate');
  masters.querySelector('.org').textContent = 'Master’s research';
  masters.querySelector('.role').textContent = 'Queen’s University · Electrical & Computer Engineering';

  const waterloo = reader.querySelector('#waterloo-basc');
  const workTerms = document.createElement('section');
  workTerms.className = 'waterloo-placements';
  workTerms.setAttribute('aria-labelledby','placement-heading');
  const header = document.createElement('header');
  const heading = document.createElement('h3');
  heading.id = 'placement-heading';
  heading.textContent = 'Co-op placements';
  const program = document.createElement('span');
  program.textContent = 'Waterloo · Nanotechnology Engineering';
  if (!folio.hasAttribute('data-coop-edition')) header.append(program);
  header.append(heading);
  workTerms.append(header);
  const placements = [...waterloo.parentElement.children].filter(node =>
    node.matches('.job') && (waterloo.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING));
  waterloo.after(workTerms);
  workTerms.append(...placements);
  // The rail measures live element positions. Refresh its selection after
  // moving the existing placement nodes under the degree that contains them.
  reader.dispatchEvent(new Event('scroll'));
})();

;
/* _waterloo-selected.js */
(() => {
  const projects = [
    {
      title: 'Graphene putty pulse sensor',
      topics: 'Devices',
      course: 'Waterloo · NE 409',
      image: 'media/waterloo-putty.webp',
      alt: 'Gloved hands stretch a piece of the graphene-filled Silly Putty.',
      description: 'I led the capstone team that made a soft pulse sensor and tested how its resistance changed under pressure.',
      reports: [['Capstone report','https://drive.google.com/file/d/1_ASe1-VFHos_GEW2bCAP4BygaYnB7fmK/view']]
    },
    {
      title: 'MEMS actuators',
      topics: 'Devices Modelling',
      course: 'Waterloo · NE 454B / 455B',
      image: 'media/motion-waterloo.webp',
      alt: 'Etched wafer with the actuator layouts patterned across its surface.',
      description: 'We designed electrothermal actuators, patterned the wafer, and compared our model with tests on released devices.',
      reports: [
        ['Design report','https://drive.google.com/file/d/1hpBYdqkcSY4YI5j8JSYS9zaJWSoEmoq2/view?usp=sharing'],
        ['Fabrication report','https://drive.google.com/file/d/1trSlCzs4N6U5Git5GH5y-ioEEWotoaBc/view?usp=sharing']
      ]
    },
    {
      id: 'thin-film-capacitor-array',
      title: 'Thin-film capacitor array',
      topics: 'Devices',
      course: 'Waterloo · NE 340L',
      image: 'media/capacitor-wafer.webp',
      alt: 'The wafer patterned with metal–insulator–semiconductor capacitor test structures.',
      description: 'I measured current and capacitance across a 5 × 5 array to investigate variation among devices of the same diameter.',
      reports: [['Characterization report','https://drive.google.com/file/d/1dLPsEwxrJ83Iu4ofvs-TpWYAwjS6XhxA/view?usp=sharing']]
    }
  ];
  function node(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }
  function projectItem(project) {
    const li = node('li','waterloo-project');
    if (project.id) li.id = project.id;
    li.dataset.course = project.course;
    li.dataset.topics = project.topics;
    const img = new Image();
    img.alt = project.alt;
    img.loading = 'lazy';
    img.src = project.image;
    const copy = node('div','waterloo-project-copy');
    copy.append(node('span','waterloo-project-course',project.course),node('h3','',project.title),
      node('p','waterloo-project-summary',project.description));
    const links = node('div','waterloo-reports');
    for (const [label,url] of project.reports) {
      const a = node('a','',label+' ↗');
      a.href = url;
      links.append(a);
    }
    copy.append(links);
    li.append(img,copy);
    return li;
  }

  function waferComparison() {
    const details = node('details','wafer-comparison');
    details.append(node('summary','','Compare the wafer structures'));
    const pair = node('div','wafer-pair');
    const diagrams = [
      'Electrothermal actuator · Joule heating expands the beams and displaces the central shuttle.',
      'MIS capacitor · The metal pads sit above an insulating film on the semiconductor.'
    ].map(caption => {
      const fig = node('figure','');
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden','true');
      fig.append(canvas,node('figcaption','',caption+' Schematic.'));
      pair.append(fig);
      return canvas;
    });
    details.append(pair);
    const draw = () => {
      if (!details.open) return;
      diagrams.forEach((canvas,index) => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        const scale = Math.min(2,devicePixelRatio || 1);
        canvas.width = Math.round(w*scale);
        canvas.height = Math.round(h*scale);
        const ctx = canvas.getContext('2d');
        ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        window.cleanroomPlates(ctx,w,h,.64,1,index,true,1);
      });
    };
    details.addEventListener('toggle',draw);
    new ResizeObserver(draw).observe(pair);
    return details;
  }
  window.addWaterlooProjects = reader => {
    const section = reader.querySelector('#selected-projects');
    const grid = section?.querySelector('.work-grid');
    if (!grid || section.querySelector('.waterloo-work')) return;
    const items = node('ul','waterloo-work');
    items.setAttribute('aria-label','University of Waterloo projects');
    items.append(...projects.map(projectItem));
    grid.before(items);
    if (window.cleanroomPlates) items.after(waferComparison());
  };
})();

;
/* _coop-portfolio.js */
(() => {
  const reader = document.querySelector('.reader');
  const variant = reader.closest('.folio').dataset.coopEdition;
  const degree = reader.querySelector('#waterloo-basc');
  degree.querySelector('.archive')?.remove();
  degree.querySelector('.entry .summary')?.remove();
  degree.querySelector('.record-link')?.remove();
  const master = reader.querySelector('#queens-graduate .summary');
  master.textContent = 'I helped equip Shideh Ameri’s new lab and developed processes with my labmates using the available cleanroom tools. I was promoted into the PhD program in 2021.';
  if (variant === 'ledger') mountPlacementIndex();
  if (variant === 'journal') window.styleJournalTimeline(reader);
  window.addWaterlooProjects(reader);
  reader.dispatchEvent(new Event('scroll'));

  function mountPlacementIndex() {
    const rows = [...reader.querySelectorAll('.waterloo-placements > .job')];
    for (const [index,row] of rows.entries()) {
      const entry = row.querySelector('.entry');
      const name = entry.querySelector('.org');
      const date = entry.querySelector('.date');
      const role = entry.querySelector('.role');
      const contents = document.createElement('div');
      contents.className = 'ledger-record';
      contents.id = row.id+'-record';
      const button = document.createElement('button');
      button.className = 'ledger-toggle';
      button.type = 'button';
      button.setAttribute('aria-controls',contents.id);
      // Retain the original heading and school mark for the sticky career bar.
      button.append(...name.childNodes);
      name.append(button);
      const text = document.createElement('div');
      text.className='ledger-text';
      for(const child of [...entry.children]) {
        if (child !== name && child !== date && child !== role) text.append(child);
      }
      const coverage = row.querySelector('.coverage-mit');
      if (coverage) text.append(coverage);
      contents.append(text);
      for(const child of [...row.children]) if(child!==entry) contents.append(child);
      row.append(contents);
      const hasDetails = Boolean(text.children.length || contents.children.length>1);
      if (!hasDetails) {
        name.replaceChildren(...button.childNodes);
        contents.remove();
        continue;
      }
      function setExpanded(expanded) {
        contents.hidden = !expanded;
        button.setAttribute('aria-expanded',String(expanded));
        row.classList.toggle('ledger-open',expanded);
      }
      setExpanded(index===0 || row.id==='mit-karnik');
      button.addEventListener('click',()=>{
        setExpanded(contents.hidden);
        reader.dispatchEvent(new Event('scroll'));
      });
    }
  }
})();

;
/* _device-context.js */
(() => {
  const hinge = 'media/fem-hinge.webp';
  const pad = 'media/fem-pad.webp';
  const mounted = 'media/device-register-extended.webp';
  function elem(tag,cls,text) {
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(text) node.textContent=text;
    return node;
  }
  function picture(src,alt) {
    const img=new Image();
    img.alt=alt;img.src=src;return img;
  }
  function key(name,text) {
    return elem('span','device-context-key device-key-'+name,text);
  }
  function addSections(plot,variant) {
    const group=elem('div','device-sections');
    const heading=elem('div','device-sections-heading','At full extension');
    const pair=elem('div','device-sections-pair');
    for(const [src,name,alt] of [
      [pad,'Mounting pad','Low-stress region in the central mounting pad.'],
      [hinge,'Folding hinge','Stress concentration at the inside bend of the folding hinge.']
    ]) {
      const cell=elem('div','device-section');
      cell.append(picture(src,alt),elem('span','device-section-label',name));
      pair.append(cell);
    }
    group.append(heading,pair);
    const scale = plot.querySelector('.pc-scale');
    if (variant==='workroom' || variant==='contact-sheet') scale.after(group);
    else if (variant==='folio') plot.querySelector('.pc-actions').before(group);
    else scale.before(group);
  }
  function addAssembly(thumb,caption) {
    const spread=elem('div','device-photo-spread');
    const loose=elem('div','device-piece');
    const bonded=elem('div','device-piece');
    const print=elem('div','device-assembly-print');
    const marker=elem('i','device-island-bracket');
    marker.setAttribute('aria-hidden','true');
    print.append(picture(mounted,'The transistor island is visible on the left strut of the extended frame.'),marker);
    loose.append(thumb,elem('span','device-piece-label','Before mounting'));
    bonded.append(print,elem('span','device-piece-label','Bonded to the frame'));
    spread.append(loose,bonded);
    caption.before(spread);
  }
  window.addDeviceContext = (reader,variant) => {
    const row=reader.querySelector('#queens-phd');
    const device=row?.querySelector('.device-thumb'), plot=row?.querySelector('.pc-figure');
    if(!device || !plot || row.classList.contains('with-device-context')) return;
    row.classList.add('with-device-context');
    const thumb=device.querySelector('.thumb-mount'), photoCaption=device.querySelector('figcaption');
    const channel=thumb.querySelector('.channel-mark');
    channel.style.borderColor='#ecab71';
    channel.style.boxShadow='0 0 0 1px #493322';
    photoCaption.replaceChildren(key('channel','Graphene channel'),document.createTextNode('Between the metal contacts on the parylene island.'));
    if(variant==='diptych') addAssembly(thumb,photoCaption);
    else addSections(plot,variant);
    const caption=plot.querySelector('.pc-caption');
    caption.replaceChildren(key('mount','Device mounting site'),document.createTextNode('I bonded the parylene island to this pad. The two frames are shown at equal height.'));
  };
})();

;
/* _linked-membrane.js */
(() => {
  const svgNS = 'http://www.w3.org/2000/svg';
  const pore = {x:323 / 520, y:84 / 347, radius:41 / 520};

  window.mountLinkedMembrane = reader => {
    const article = reader.querySelector('.coverage-mit.news-pair');
    const track = reader.querySelector('#mit-karnik .pore-track');
    if (!article || !track || article.contains(track)) return;

    const figure = track.querySelector('.pore-sticky');
    const model = figure.querySelector('.pore-media');
    const report = figure.querySelector('.record-link');
    reader.querySelector('#mit-karnik .entry').append(report);
    const caption = document.createElement('figcaption');
    caption.className = 'pore-news-foot';
    caption.textContent = 'Membrane deflection · schematic';
    figure.classList.add('linked-membrane');
    figure.replaceChildren(model,caption);

    const drawing = document.createElementNS(svgNS,'svg');
    drawing.setAttribute('class','pore-correspondence');
    drawing.setAttribute('aria-hidden','true');
    const ring = document.createElementNS(svgNS,'circle');
    const guide = document.createElementNS(svgNS,'path');
    drawing.append(guide,ring);
    article.append(track,drawing);

    window.followFigureScroll(reader,model,load=>{
      model.dispatchEvent(new CustomEvent('pore-load',{detail:load}));
    });

    // All editions reproduce the same composite. Register the pore in image
    // coordinates, including the cover crop at the current card dimensions.
    const group = article.querySelector('.news-pair-group');
    const rail = group.querySelector('.news-pair-track');
    const images = [...rail.querySelectorAll('img')];
    const canvas = model.querySelector('canvas');
    function trace() {
      const photo = images[Number(group.dataset.item) || 0];
      const image = photo.getBoundingClientRect();
      const clip = rail.getBoundingClientRect();
      const base = article.getBoundingClientRect();
      const screen = canvas.getBoundingClientRect();
      if (!image.width || !screen.width) return;
      const scale = Math.max(image.width / 520,image.height / 347);
      const w = 520*scale, h = 347*scale;
      const [px,py] = getComputedStyle(photo).objectPosition.split(' ').map(value=>parseFloat(value)/100);
      // Coordinates inside the SVG use the article's padding box.
      const ox = base.left+article.clientLeft, oy = base.top+article.clientTop;
      const x = image.left-ox + (image.width-w)*px + w*pore.x;
      const y = image.top-oy + (image.height-h)*py + h*pore.y;
      const r = w*pore.radius;
      const shown = x-r >= Math.max(image.left,clip.left)-ox && x+r <= Math.min(image.right,clip.right)-ox &&
        y-r >= image.top-oy && y+r <= image.bottom-oy;
      drawing.style.visibility = shown ? 'visible' : 'hidden';
      if (!shown) return;
      ring.setAttribute('cx',x);
      ring.setAttribute('cy',y);
      ring.setAttribute('r',r);
      // Exit through the bottom of the photo and cross the clear gap to the
      // model. The leftmost rim vertex stays fixed as pressure changes.
      const elbow = image.bottom-oy+8;
      const ex = screen.left-ox+screen.width*(.5-.427);
      const ey = screen.top-oy+screen.height*.56;
      guide.setAttribute('d',`M ${x} ${y+r} V ${elbow} L ${ex} ${ey}`);
    }
    const sizes = new ResizeObserver(trace);
    for (const item of [article,rail,model,...images]) sizes.observe(item);
    rail.addEventListener('scroll',trace,{passive:true});
    trace();
  };
})();

;
/* _workroom-copy.js */
(() => {
  const copy = [
    ['#queens-phd .entry .summary',
      'I fabricated graphene transistors and designed a folding frame to protect their channels under tension.'],
    ['#queens-graduate .summary',
      'My labmates and I equipped Shideh Ameri’s new lab and developed its cleanroom processes. I was promoted to the PhD program in 2021.'],
    ['#harvard-wyss .summary',
      'I designed filtration tests for liquid-gated membranes and built the LabVIEW system that recorded the results.'],
    ['#mcmaster-cpr .summary',
      'I built a low-cost CPR manikin with real-time compression feedback and helped draft its patent application.'],
    ['#mit-karnik .entry > .summary',
      'I fabricated single-layer graphene membranes and automated pressure and flow measurements for burst tests.'],
    ['#mcmaster-ecg .summary',
      'I repaired contactless ECG electrodes and measured their noise and power draw.'],
    ['.coverage-wyss .coverage-caption',
      'Wyss Institute illustration, published before my placement.'],
    ['.waterloo-project[data-course$="NE 409"] .waterloo-project-summary',
      'I led the team that mixed graphene into Silly Putty and measured its resistance under pressure.'],
    ['.waterloo-project[data-course$="NE 454B / 455B"] .waterloo-project-summary',
      'We designed and patterned electrothermal actuators, then compared measured displacement with our model.'],
    ['.waterloo-project[data-course$="NE 340L"] .waterloo-project-summary',
      'I measured current and capacitance across a 5 × 5 array to see why equally sized capacitors varied.'],
    ['.work-link[href$="/ML"] .work-copy p',
      'I trained a neural network on handwritten digits in MATLAB.'],
    ['.work-link[href$="/ecg"] .work-copy p',
      'These capacitive electrodes could pick up a heartbeat through a shirt sleeve.'],
    ['.work-link[href$="/ece250"] .work-copy p',
      'I documented my implementations, from linked lists to finding a graph’s critical path.'],
    ['.work-study .work-copy p',
      'I used fast orthogonal search to fit a polynomial to noisy simulation data.'],
    ['.work-study .study-fit figcaption',
      'Queen’s · ELEC 841. A cubic tracked the held-out test data closely, even though the simulated system had a fourth-degree term.']
  ];

  window.trimWorkroomCopy = reader => {
    if (!reader.closest('[data-workroom-focus]')) return;
    for (const [selector, words] of copy) {
      const node = reader.querySelector(selector);
      if (node) node.textContent = words;
    }
    const entry = reader.querySelector('#mit-karnik .entry');
    const links = [
      [entry.querySelector('a.research-citation'), 'Nano Letters'],
      [entry.querySelector('.record-link[href$="/graphene"]'), 'Instrumentation'],
      [entry.querySelector('.record-link[href*="drive.google.com"]'), 'Report']
    ];
    const nav = document.createElement('nav');
    nav.className = 'mit-research-links';
    nav.setAttribute('aria-label', 'MIT membrane research');
    for (const [link,label] of links) {
      if (!link) continue;
      const description = link.getAttribute('aria-label') || link.textContent.replace('↗','').trim();
      link.setAttribute('aria-label', label + ' — ' + description);
      link.textContent = label;
      link.className = 'research-resource';
      nav.append(link);
    }
    if (nav.childElementCount) entry.append(nav);
  };
})();

;
/* _workroom-focus.js */
(() => {
  // Static two-column timeline for the focused workroom: placements on the
  // left, and the real press coverage beside the role it reports on. An
  // article spans down through the text-only roles that follow it, so the
  // left column never waits on a tall figure. In one column the DOM order
  // (role, then its article) is the reading order, with no swapping.
  window.makeWorkroomFocus = reader => {
    const section = reader.querySelector('.waterloo-placements');
    if (!section || section.querySelector('.wf-grid')) return;
    const rows = [...section.querySelectorAll(':scope > .job')];
    const grid = document.createElement('div');
    grid.className = 'rr-catalog wf-grid';
    section.append(grid);
    const exhibits = [];
    rows.forEach((row, index) => {
      row.style.setProperty('--wf-row', index + 1);
      grid.append(row);
      const article = row.querySelector(':scope > .coverage-item');
      if (!article) return;
      const exhibit = document.createElement('div');
      exhibit.className = 'wf-exhibit';
      exhibit.id = 'exhibit-' + row.id;
      exhibit.append(article);
      grid.append(exhibit);
      row.classList.add('wf-has-exhibit');
      exhibits.push({exhibit, start: index + 1});
    });
    exhibits.forEach(({exhibit, start}, index) => {
      const end = index + 1 < exhibits.length ? exhibits[index + 1].start : rows.length + 1;
      exhibit.style.setProperty('--wf-rows', `${start} / ${end}`);
    });

    // Share the doctoral row's right column so every exhibit on the page
    // starts on the same vertical line.
    const bay = reader.querySelector('#queens-phd .analysis-bay');
    if (!bay) return;
    const doctoral = reader.querySelector('#queens-phd');
    doctoral.querySelector(':scope > .device-thumb').remove();
    const notes = reader.querySelector('.doctoral-notes');
    doctoral.querySelector('.entry').append(notes.querySelector('.academic-contributions'));
    bay.append(notes.querySelector('.coverage-fellowship'));
    notes.remove();
    const queens = document.createElement('div');
    queens.className = 'queens-period';
    doctoral.before(queens);
    queens.append(doctoral, reader.querySelector('#queens-graduate'));
    const measure = () => {
      const column = bay.getBoundingClientRect();
      const box = grid.getBoundingClientRect();
      const width = box.right - column.left;
      if (column.width && width > 0 && width < box.width * .7) grid.style.setProperty('--wf-right', width + 'px');
      else grid.style.removeProperty('--wf-right');
    };
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    observer.observe(bay);
    measure();
  };
})();

;
/* _history-study.js */
(() => {
  const page = document.querySelector('[data-history-study]');
  const reader = page.querySelector('.reader');
  const mit = reader.querySelector('#mit-karnik');
  const track = mit.querySelector('.pore-track');
  mit.append(track.querySelector('.coverage-mit'));
  mit.querySelector('.entry').append(track);

  const notes = reader.querySelector('.academic-contributions');
  const service = notes.querySelector('.degree-contributions');
  const committee = service.querySelector('dd');
  committee.textContent = committee.textContent;
  notes.querySelector('.course-subjects').append(service.firstElementChild);
  service.remove();

  if (!page.hasAttribute('data-device-study')) window.addDeviceContext(reader, page.dataset.historyStudy);
  if (page.dataset.historyStudy === 'diptych') window.makeDiptychHistory(reader);
  if (page.dataset.historyStudy === 'folio') window.makeFolioHistory(reader);
  if (page.dataset.historyStudy === 'undertone' || page.dataset.historyStudy === 'reading-room' || page.hasAttribute('data-living-history')) {
    const degree = reader.querySelector('#waterloo-basc');
    const placements = reader.querySelector('.waterloo-placements');
    const group = document.createElement('section');
    group.className = 'degree-family';
    degree.querySelector('.org').id = 'waterloo-degree';
    group.setAttribute('aria-labelledby','waterloo-degree');
    degree.before(group);
    group.append(degree,placements);
    // The page outline follows the same degree → work terms → employer tree.
    placements.querySelector('#placement-heading').setAttribute('aria-level','4');
    for (const heading of placements.querySelectorAll('.org')) heading.setAttribute('aria-level','5');
  }
  if (page.hasAttribute('data-workroom-focus')) window.makeWorkroomFocus(reader);
  else if (page.dataset.historyStudy === 'reading-room' || page.hasAttribute('data-reading-room')) window.makeReadingRoom(reader);
  if (page.dataset.historyStudy === 'workroom') {
    const heading = reader.querySelector('#placement-heading');
    heading.textContent = 'Waterloo co-op placements';
    const dates = document.createElement('span');
    dates.className = 'term-dates';
    dates.textContent = '2014–17';
    heading.after(dates);
    const rail = reader.querySelector('.history-head');
    const measureRail = () => reader.style.setProperty('--room-rail', rail.offsetHeight+'px');
    new ResizeObserver(measureRail).observe(rail);
    measureRail();
  }
  if (page.dataset.historyStudy === 'contact-sheet') window.makeContactSheet(reader);
  if (page.hasAttribute('data-workroom-focus')) {
    window.mountLinkedMembrane(reader);
    window.trimWorkroomCopy(reader);
  } else if (page.hasAttribute('data-living-history')) window.mountMembraneInspection(reader);
  reader.dispatchEvent(new Event('scroll'));
})();

;
/* _project-index.js */
(() => {
  const section = document.querySelector('[data-project-index] #selected-projects');
  if (!section) return;
  const grid = section.querySelector('.work-grid');
  const courseProjects = section.querySelector('.waterloo-work');

  grid.prepend(...courseProjects.children);
  grid.prepend(...grid.querySelectorAll('.project-feature'));
  courseProjects.remove();
  grid.id = 'workroom-project-list';
  grid.classList.add('project-index-grid');
  const cards = [...grid.children];
  const controls = document.createElement('div');
  controls.className = 'project-filters';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Filter projects by subject');
  const status = document.createElement('span');
  status.className = 'project-result-count';
  status.setAttribute('role','status');
  status.setAttribute('aria-atomic','true');

  const subjects = [
    {id:'selected-projects', label:'All'},
    {id:'projects-ai-software', label:'AI & software', topic:'ai-software'},
    {id:'projects-devices', label:'Devices', topic:'Devices'},
    {id:'projects-modelling', label:'Modelling', topic:'Modelling'}
  ];
  function filter(subject) {
    for (const button of controls.querySelectorAll('button')) {
      button.setAttribute('aria-pressed',String(button.dataset.filter === subject.id));
    }
    let count = 0;
    for (const card of cards) {
      card.hidden = Boolean(subject.topic) && !card.dataset.topics.split(' ').includes(subject.topic);
      if (!card.hidden) count++;
    }
    status.textContent = count + (count === 1 ? ' project' : ' projects');
  }

  for (const subject of subjects) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = subject.label;
    button.dataset.filter = subject.id;
    if (subject.topic) button.id = subject.id;
    button.setAttribute('aria-controls',grid.id);
    button.addEventListener('click',()=>{ location.hash = subject.id; });
    controls.append(button);
  }
  // The masthead toggle shows its action in words. The shared renderer
  // rewrites its text on every change, so split the verb back out then.
  const motion = document.querySelector('[data-project-index] .mast .motion');
  if (motion) {
    const label = () => {
      const [verb, ...rest] = motion.textContent.trim().split(' ');
      if (motion.querySelector('.motion-verb') || !verb) return;
      const word = document.createElement('span');
      word.className = 'motion-verb';
      word.textContent = verb;
      const noun = document.createElement('span');
      noun.className = 'motion-noun';
      noun.textContent = rest.length ? ' ' + rest.join(' ') : '';
      motion.replaceChildren(word, noun);
    };
    new MutationObserver(label).observe(motion, {childList:true});
    label();
  }

  const bar = document.createElement('div');
  bar.className = 'project-index-bar';
  bar.append(controls,status);
  grid.before(bar);

  // Native anchor navigation resolves against the undocked timeline. Once
  // its sticky rail has settled, align the projects with the visible rail.
  const reader = section.closest('.reader');
  const rail = reader.querySelector('.history-head');
  const bylineLinks = [...reader.querySelectorAll('.intro p a[href^="#"]')];
  const destinations = new Map();
  for (const link of bylineLinks) {
    const target = document.getElementById(link.hash.slice(1));
    if (!target) continue;
    destinations.set(link.hash, target);
    if (target.tabIndex < 0) target.tabIndex = -1;
  }
  function followFragment() {
    const hash = location.hash;
    const subject = subjects.find(item => '#' + item.id === hash);
    filter(subject || subjects[0]);
    const target = subject ? section : destinations.get(hash);
    if (!target) return;
    requestAnimationFrame(() => {
      if (location.hash === hash) {
        reader.scrollTop += target.getBoundingClientRect().top - rail.getBoundingClientRect().bottom;
      }
    });
  }
  // Clicking the same fragment a second time doesn't fire hashchange.
  [...bylineLinks, reader.querySelector('.projects-jump')].forEach(link=>{
    link.addEventListener('click',()=>{
      if (link.hash === location.hash) followFragment();
    });
  });
  window.addEventListener('hashchange',followFragment);
  window.addEventListener('load',followFragment,{once:true});
  followFragment();
})();
